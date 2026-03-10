# -*- coding: utf-8 -*-
"""
PNSYS Flask 后端服务器
- 静态文件托管（替代 python -m http.server）
- SQLite 数据库持久化
- RESTful API 端点
"""

import os
import json
import sqlite3
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory

# ============================================================
# Flask 应用配置
# ============================================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, 'pnsys.db')
DOCS_DIR = os.path.join(BASE_DIR, 'docs')
CACHE_DIR = os.path.join('D:\\PNSYS', '缓存')

app = Flask(__name__, static_folder=None)  # 禁用默认 static，手动托管


# ============================================================
# 数据库工具
# ============================================================

def get_db():
    """获取数据库连接（每次请求创建新连接）"""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row  # 返回字典风格的行
    conn.execute('PRAGMA journal_mode=WAL')
    return conn


def init_db():
    """初始化数据库表"""
    conn = get_db()
    conn.execute('''
        CREATE TABLE IF NOT EXISTS documents (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            filename    TEXT    NOT NULL,
            functions   TEXT    DEFAULT '',
            views       TEXT    DEFAULT '',
            modules     TEXT    DEFAULT '',
            doc_name    TEXT    DEFAULT '',
            doc_function TEXT   DEFAULT '',
            doc_module  TEXT    DEFAULT '',
            form_data   TEXT    DEFAULT '{}',
            created_at  TEXT    DEFAULT (datetime('now', 'localtime')),
            updated_at  TEXT    DEFAULT (datetime('now', 'localtime'))
        )
    ''')
    # 迁移：为已有数据库添加新列（如果不存在）
    try:
        conn.execute('ALTER TABLE documents ADD COLUMN doc_name TEXT DEFAULT ""')
    except sqlite3.OperationalError:
        pass
    try:
        conn.execute('ALTER TABLE documents ADD COLUMN doc_function TEXT DEFAULT ""')
    except sqlite3.OperationalError:
        pass
    try:
        conn.execute('ALTER TABLE documents ADD COLUMN doc_module TEXT DEFAULT ""')
    except sqlite3.OperationalError:
        pass
    try:
        conn.execute('ALTER TABLE documents ADD COLUMN form_data TEXT DEFAULT "{}"')
    except sqlite3.OperationalError:
        pass
    conn.commit()
    conn.close()
    # 确保 docs 和 缓存 目录存在
    os.makedirs(DOCS_DIR, exist_ok=True)
    os.makedirs(CACHE_DIR, exist_ok=True)


def row_to_dict(row):
    """将 sqlite3.Row 转为普通字典"""
    return dict(row) if row else None


# ============================================================
# 静态文件托管
# ============================================================

@app.route('/')
def serve_index():
    """首页"""
    return send_from_directory(BASE_DIR, 'index.html')


@app.route('/<path:filepath>')
def serve_static(filepath):
    """托管所有静态文件（HTML / CSS / JS 等）"""
    # 排除 API 路径
    if filepath.startswith('api/'):
        return jsonify({'error': 'Not Found'}), 404
    return send_from_directory(BASE_DIR, filepath)


# ============================================================
# REST API — 文档管理
# ============================================================

@app.route('/api/documents', methods=['GET'])
def get_documents():
    """获取所有文档列表"""
    conn = get_db()
    rows = conn.execute(
        'SELECT * FROM documents ORDER BY updated_at DESC'
    ).fetchall()
    conn.close()
    return jsonify([row_to_dict(r) for r in rows])


@app.route('/api/documents', methods=['POST'])
def create_document():
    """创建新文档"""
    data = request.get_json(force=True)

    filename = data.get('filename', '').strip()
    if not filename:
        return jsonify({'error': '文件名不能为空'}), 400

    functions = data.get('functions', '')
    views = data.get('views', '')
    modules = data.get('modules', '')

    conn = get_db()
    cursor = conn.execute(
        '''INSERT INTO documents (filename, functions, views, modules)
           VALUES (?, ?, ?, ?)''',
        (filename, functions, views, modules)
    )
    new_id = cursor.lastrowid
    conn.commit()

    row = conn.execute(
        'SELECT * FROM documents WHERE id = ?', (new_id,)
    ).fetchone()
    conn.close()

    return jsonify(row_to_dict(row)), 201


@app.route('/api/documents/<int:doc_id>', methods=['GET'])
def get_document(doc_id):
    """获取单个文档"""
    conn = get_db()
    row = conn.execute(
        'SELECT * FROM documents WHERE id = ?', (doc_id,)
    ).fetchone()
    conn.close()

    if not row:
        return jsonify({'error': '文档不存在'}), 404
    return jsonify(row_to_dict(row))


@app.route('/api/documents/<int:doc_id>', methods=['PUT'])
def update_document(doc_id):
    """更新文档（含完整表单数据）"""
    data = request.get_json(force=True)
    conn = get_db()

    row = conn.execute(
        'SELECT * FROM documents WHERE id = ?', (doc_id,)
    ).fetchone()
    if not row:
        conn.close()
        return jsonify({'error': '文档不存在'}), 404

    filename = data.get('filename', row['filename']).strip()
    functions = data.get('functions', row['functions'])
    views = data.get('views', row['views'])
    modules = data.get('modules', row['modules'])
    doc_name = data.get('doc_name', row['doc_name'] or '')
    doc_function = data.get('doc_function', row['doc_function'] or '')
    doc_module = data.get('doc_module', row['doc_module'] or '')
    form_data = data.get('form_data', row['form_data'] or '{}')
    now = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

    # 如果 doc_name 有值，用它作为 filename
    if doc_name:
        filename = doc_name

    conn.execute(
        '''UPDATE documents
           SET filename = ?, functions = ?, views = ?, modules = ?,
               doc_name = ?, doc_function = ?, doc_module = ?,
               form_data = ?, updated_at = ?
           WHERE id = ?''',
        (filename, functions, views, modules,
         doc_name, doc_function, doc_module,
         form_data if isinstance(form_data, str) else json.dumps(form_data, ensure_ascii=False),
         now, doc_id)
    )
    conn.commit()

    # 生成 markdown 文件
    _save_markdown(doc_id, conn)

    updated = conn.execute(
        'SELECT * FROM documents WHERE id = ?', (doc_id,)
    ).fetchone()
    conn.close()

    return jsonify(row_to_dict(updated))


@app.route('/api/documents/<int:doc_id>', methods=['DELETE'])
def delete_document(doc_id):
    """删除文档"""
    conn = get_db()
    row = conn.execute(
        'SELECT * FROM documents WHERE id = ?', (doc_id,)
    ).fetchone()
    if not row:
        conn.close()
        return jsonify({'error': '文档不存在'}), 404

    # 获取文档名称，用于查找 md 文件
    doc = row_to_dict(row)
    doc_name = doc.get('doc_name') or doc.get('filename') or str(doc_id)

    conn.execute('DELETE FROM documents WHERE id = ?', (doc_id,))
    conn.commit()
    conn.close()

    # 将 md 文件移入缓存目录（而非直接删除）
    if doc_name:
        md_path = os.path.join(DOCS_DIR, f'{doc_name}.md')
        if os.path.exists(md_path):
            import shutil
            cache_path = os.path.join(CACHE_DIR, f'{doc_name}.md')
            shutil.move(md_path, cache_path)

    return jsonify({'message': '删除成功', 'id': doc_id})


# ============================================================
# Markdown 文件生成
# ============================================================

def _save_markdown(doc_id, conn):
    """根据文档数据生成 markdown 文件保存到 docs/ 目录"""
    row = conn.execute(
        'SELECT * FROM documents WHERE id = ?', (doc_id,)
    ).fetchone()
    if not row:
        return

    doc = row_to_dict(row)
    lines = []
    lines.append(f"# {doc.get('doc_name') or doc.get('filename', '')}")
    lines.append('')
    lines.append(f"**创建时间**: {doc.get('created_at', '')}")
    lines.append(f"**更新时间**: {doc.get('updated_at', '')}")
    lines.append('')

    # 基础信息
    lines.append('## 基础信息')
    lines.append('')
    lines.append(f"| 字段 | 值 |")
    lines.append(f"|------|------|")
    lines.append(f"| Name | {doc.get('doc_name', '')} |")

    # 解析 form_data
    form_data_str = doc.get('form_data', '{}')
    try:
        form = json.loads(form_data_str) if isinstance(form_data_str, str) else form_data_str
    except json.JSONDecodeError:
        form = {}

    lines.append(f"| Name Alia | {form.get('doc_name_alia', '')} |")
    lines.append(f"| Function | {doc.get('doc_function', '')} |")
    lines.append(f"| Module | {doc.get('doc_module', '')} |")
    lines.append(f"| Product | {form.get('doc_product', '')} |")
    lines.append(f"| Feature | {form.get('doc_feature', '')} |")
    lines.append('')

    # Name Alia 区
    lines.append('## Name Alia')
    lines.append('')
    lines.append(f"| 中文名 | 英文名 | Product |")
    lines.append(f"|--------|--------|---------|")
    lines.append(f"| {form.get('doc_name_alia_cn', '')} | {form.get('doc_name_alia_en', '')} | {form.get('doc_product_alia', '')} |")
    lines.append('')

    # VIST模块
    vist = form.get('vist_modules', [])
    if vist and isinstance(vist, list) and len(vist) > 0:
        lines.append('## VIST模块')
        lines.append('')
        lines.append('| VIST模块名称 | Product | Support Product |')
        lines.append('|-------------|---------|-----------------|')
        for row_data in vist:
            lines.append(f"| {row_data.get('vist_name', '')} | {row_data.get('product', '')} | {row_data.get('support_product', '')} |")
        lines.append('')

    # Cmd Key特性
    cmd_keys = form.get('cmd_key_features', [])
    if cmd_keys and isinstance(cmd_keys, list) and len(cmd_keys) > 0:
        lines.append('## Cmd Key特性')
        lines.append('')
        lines.append('| 索引 | Cmd Key | Parameter Type | Parameter Range | Default Value | 中文帮助 | 英文帮助 | Product |')
        lines.append('|------|---------|---------------|-----------------|---------------|---------|---------|---------|')
        for row_data in cmd_keys:
            lines.append(f"| {row_data.get('index', '')} | {row_data.get('cmd_key', '')} | {row_data.get('param_type', '')} | {row_data.get('param_range', '')} | {row_data.get('default_value', '')} | {row_data.get('help_cn', '')} | {row_data.get('help_en', '')} | {row_data.get('product', '')} |")
        lines.append('')

    # Cmd Line
    cmd_lines = form.get('cmd_lines', [])
    if cmd_lines and isinstance(cmd_lines, list) and len(cmd_lines) > 0:
        lines.append('## Cmd Line')
        lines.append('')
        lines.append('| Cmd Line | Product |')
        lines.append('|----------|---------|')
        for row_data in cmd_lines:
            lines.append(f"| {row_data.get('cmd_line', '')} | {row_data.get('product', '')} |")
        lines.append('')

    # VIEW
    view_modules = form.get('view_modules', [])
    if view_modules and isinstance(view_modules, list) and len(view_modules) > 0:
        lines.append('## VIEW')
        lines.append('')
        lines.append('| VIEW名称 | 设备中的View名称 | Product | Feature |')
        lines.append('|----------|-----------------|---------|---------|')
        for row_data in view_modules:
            lines.append(f"| {row_data.get('view_name', '')} | {row_data.get('device_view_name', '')} | {row_data.get('product', '')} | {row_data.get('feature', '')} |")
        lines.append('')

    # 写入文件（用 Name 命名）
    md_content = '\n'.join(lines)
    doc_name = doc.get('doc_name') or doc.get('filename') or str(doc_id)
    md_path = os.path.join(DOCS_DIR, f'{doc_name}.md')
    with open(md_path, 'w', encoding='utf-8') as f:
        f.write(md_content)


# ============================================================
# 启动入口
# ============================================================

if __name__ == '__main__':
    init_db()
    print('✦ PNSYS 后端服务器已启动')
    print('  → http://localhost:3000/')
    app.run(host='0.0.0.0', port=3000, debug=True)
