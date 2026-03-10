// ========== CLI Page Logic ==========

document.addEventListener('DOMContentLoaded', function () {
  var panel = document.getElementById('createDocPanel');
  var overlay = document.getElementById('panelOverlay');
  var btnAdd = document.getElementById('btn-add');
  var btnClose = document.getElementById('panelCloseBtn');

  // ============================================================
  // 1. 动态渲染弹窗选项（从 MODAL_DATA 生成，带 + 展开/收起小项）
  // ============================================================

  function renderModalItems(containerId, items) {
    var container = document.getElementById(containerId);
    if (!container || !items) return;
    container.innerHTML = '';

    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      var group = document.createElement('div');
      group.className = 'checkbox-group';

      // --- 主选项行：☐ + 文本 ---
      var header = document.createElement('div');
      header.className = 'checkbox-group-header';

      // 圆形选择按钮（在最前面）
      var cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'group-checkbox';
      cb.value = item.value;

      // + 标识符（在选择按钮后面）
      var toggle = document.createElement('span');
      toggle.className = 'expand-toggle';
      toggle.textContent = '+';
      toggle.setAttribute('role', 'button');
      toggle.setAttribute('tabindex', '0');

      // 文本标签
      var labelText = document.createElement('span');
      labelText.className = 'group-label';
      labelText.textContent = item.label;

      header.appendChild(cb);
      header.appendChild(toggle);
      header.appendChild(labelText);
      group.appendChild(header);

      // --- 小项容器 ---
      if (item.subs && item.subs.length > 0) {
        var subContainer = document.createElement('div');
        subContainer.className = 'checkbox-sub-items';

        for (var s = 0; s < item.subs.length; s++) {
          var sub = item.subs[s];
          var subLabel = document.createElement('label');
          subLabel.className = 'checkbox-item';
          var subCb = document.createElement('input');
          subCb.type = 'checkbox';
          subCb.value = sub.value;
          subLabel.appendChild(subCb);
          subLabel.appendChild(document.createTextNode(' ' + sub.label));
          subContainer.appendChild(subLabel);
        }

        group.appendChild(subContainer);

        // + / − 切换
        (function (t, sc) {
          t.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            var isOpen = sc.classList.contains('open');
            if (isOpen) {
              sc.classList.remove('open');
              t.textContent = '+';
              t.classList.remove('expanded');
            } else {
              sc.classList.add('open');
              t.textContent = '−';
              t.classList.add('expanded');
            }
          });
        })(toggle, subContainer);
      }

      container.appendChild(group);
    }
  }

  // 初始化渲染三个弹窗内容
  if (typeof MODAL_DATA !== 'undefined') {
    renderModalItems('checklist-functions', MODAL_DATA.functions);
    renderModalItems('checklist-views', MODAL_DATA.views);
    renderModalItems('checklist-modules', MODAL_DATA.modules);
  }

  // ============================================================
  // 2. 侧面板 开/关
  // ============================================================

  function openPanel() {
    if (panel) panel.classList.add('open');
    if (overlay) overlay.classList.add('open');
  }

  function closePanel() {
    if (panel) panel.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
  }

  if (btnAdd) btnAdd.addEventListener('click', openPanel);
  if (btnClose) btnClose.addEventListener('click', closePanel);
  if (overlay) overlay.addEventListener('click', closePanel);

  // ============================================================
  // 3. 侧面板底部按钮：取消 / 确认
  // ============================================================

  var panelCancelBtn = document.getElementById('panelCancelBtn');
  var panelConfirmBtn = document.getElementById('panelConfirmBtn');

  // 取消 → 关闭面板
  if (panelCancelBtn) {
    panelCancelBtn.addEventListener('click', closePanel);
  }

  // 确认 → 保存到后端 → 跳转三层网页
  if (panelConfirmBtn) {
    panelConfirmBtn.addEventListener('click', function () {
      var filename = (document.getElementById('input-filename') || {}).value || '';
      if (!filename.trim()) {
        alert('请输入文件名');
        return;
      }

      var functions = getDisplayText('display-functions');
      var views = getDisplayText('display-views');
      var modules = getDisplayText('display-modules');

      // 通过 API 创建文档
      API.createDocument({
        filename: filename.trim(),
        functions: functions,
        views: views,
        modules: modules
      }).then(function (doc) {
        // 跳转到三层文档详情页
        window.location.href = 'cli-doc.html?id=' + doc.id;
      }).catch(function (err) {
        alert('创建文档失败：' + err.message);
      });
    });
  }

  /** 读取 selector-display 的文本（排除"未选择"） */
  function getDisplayText(displayId) {
    var el = document.getElementById(displayId);
    if (!el || !el.classList.contains('has-value')) return '';
    return el.textContent || '';
  }

  // ============================================================
  // 4. 弹窗打开
  // ============================================================

  document.querySelectorAll('.selector-btn[data-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var modalId = btn.getAttribute('data-modal');
      var modal = document.getElementById(modalId);
      if (modal) modal.classList.add('open');
    });
  });

  // ============================================================
  // 5. 弹窗关闭
  // ============================================================

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var modalId = btn.getAttribute('data-close-modal');
      var modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.remove('open');
        var search = modal.querySelector('.modal-search');
        if (search) {
          search.value = '';
          search.dispatchEvent(new Event('input'));
        }
      }
    });
  });

  // 点击遮罩层关闭
  document.querySelectorAll('.modal-overlay').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (e.target === el) {
        el.classList.remove('open');
        var search = el.querySelector('.modal-search');
        if (search) {
          search.value = '';
          search.dispatchEvent(new Event('input'));
        }
      }
    });
  });

  // ============================================================
  // 6. 勾选确认
  // ============================================================

  document.querySelectorAll('.modal-confirm[data-confirm]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var type = btn.getAttribute('data-confirm');
      var checklist = document.getElementById('checklist-' + type);
      var display = document.getElementById('display-' + type);
      var modal = document.getElementById('modal-' + type);

      if (!checklist || !display) return;

      // 收集所有已勾选项（主选项 + 小项）
      var checked = [];
      checklist.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
        checked.push(cb.value);
      });

      if (checked.length > 0) {
        display.textContent = checked.join(', ');
        display.classList.add('has-value');
      } else {
        display.textContent = '未选择';
        display.classList.remove('has-value');
      }

      if (modal) {
        modal.classList.remove('open');
        var search = modal.querySelector('.modal-search');
        if (search) {
          search.value = '';
          search.dispatchEvent(new Event('input'));
        }
      }
    });
  });

  // ============================================================
  // 7. 搜索过滤（支持分组结构）
  // ============================================================

  document.querySelectorAll('.modal-search[data-search-target]').forEach(function (input) {
    input.addEventListener('input', function () {
      var targetId = input.getAttribute('data-search-target');
      var container = document.getElementById(targetId);
      if (!container) return;

      var keyword = input.value.trim().toLowerCase();

      // 遍历每个 checkbox-group
      container.querySelectorAll('.checkbox-group').forEach(function (group) {
        var subContainer = group.querySelector('.checkbox-sub-items');
        var toggleBtn = group.querySelector('.expand-toggle');

        if (keyword === '') {
          group.style.display = '';
          // 重置：收起小项
          if (subContainer) {
            subContainer.classList.remove('open');
            if (toggleBtn) { toggleBtn.textContent = '+'; toggleBtn.classList.remove('expanded'); }
          }
          return;
        }

        // 检查主选项文本
        var headerText = '';
        var headerLabel = group.querySelector('.checkbox-group-header .group-label');
        if (headerLabel) headerText = headerLabel.textContent.trim().toLowerCase();

        // 检查小项文本
        var subMatch = false;
        group.querySelectorAll('.checkbox-sub-items .checkbox-item').forEach(function (sub) {
          var subText = sub.textContent.trim().toLowerCase();
          if (subText.indexOf(keyword) !== -1) subMatch = true;
        });

        if (headerText.indexOf(keyword) !== -1 || subMatch) {
          group.style.display = '';
          // 如果小项匹配，自动展开该组
          if (subMatch && subContainer) {
            subContainer.classList.add('open');
            if (toggleBtn) { toggleBtn.textContent = '−'; toggleBtn.classList.add('expanded'); }
          }
        } else {
          group.style.display = 'none';
        }
      });
    });
  });

  // ============================================================
  // 8. 文件管理区域 — 加载并显示文档列表
  // ============================================================

  var fileListContainer = document.getElementById('fileListContainer');
  var fileListPlaceholder = document.getElementById('fileListPlaceholder');
  var fileListToolbar = document.getElementById('fileListToolbar');
  var selectAllCheckbox = document.getElementById('selectAllCheckbox');
  var selectedDocIds = new Set();

  function loadDocumentList() {
    if (!fileListContainer) return;
    selectedDocIds.clear();
    if (selectAllCheckbox) selectAllCheckbox.checked = false;

    API.getDocuments().then(function (docs) {
      // 先清除所有已有卡片
      var existing = fileListContainer.querySelectorAll('.file-card');
      existing.forEach(function (el) { el.remove(); });

      if (!docs || docs.length === 0) {
        if (fileListPlaceholder) fileListPlaceholder.style.display = '';
        if (fileListToolbar) fileListToolbar.style.display = 'none';
        return;
      }

      if (fileListPlaceholder) fileListPlaceholder.style.display = 'none';
      if (fileListToolbar) fileListToolbar.style.display = '';

      for (var i = 0; i < docs.length; i++) {
        var doc = docs[i];
        var card = createFileCard(doc);
        fileListContainer.appendChild(card);
      }
    }).catch(function () {
      // 加载失败时保留 placeholder
    });
  }

  function createFileCard(doc) {
    var card = document.createElement('div');
    card.className = 'file-card';
    card.setAttribute('data-doc-id', doc.id);

    // 选择框
    var checkWrap = document.createElement('div');
    checkWrap.className = 'file-card-check';
    var checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'file-checkbox';
    checkbox.setAttribute('data-id', doc.id);
    checkWrap.appendChild(checkbox);

    // 勾选逻辑
    checkbox.addEventListener('change', function (e) {
      e.stopPropagation();
      if (checkbox.checked) {
        selectedDocIds.add(doc.id);
        card.classList.add('selected');
      } else {
        selectedDocIds.delete(doc.id);
        card.classList.remove('selected');
      }
    });
    // 阻止勾选区域冒泡到卡片的跳转
    checkWrap.addEventListener('click', function (e) { e.stopPropagation(); });

    // 文件图标
    var iconDiv = document.createElement('div');
    iconDiv.className = 'file-card-icon';
    iconDiv.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>';

    // 信息区
    var infoDiv = document.createElement('div');
    infoDiv.className = 'file-card-info';

    var nameDiv = document.createElement('div');
    nameDiv.className = 'file-card-name';
    nameDiv.textContent = doc.doc_name || doc.filename || '未命名';

    var metaDiv = document.createElement('div');
    metaDiv.className = 'file-card-meta';

    // Function 标签
    var funcText = doc.doc_function || doc.functions || '';
    if (funcText) {
      var funcTag = document.createElement('span');
      funcTag.className = 'file-card-tag tag-func';
      funcTag.textContent = funcText.length > 20 ? funcText.substring(0, 20) + '...' : funcText;
      metaDiv.appendChild(funcTag);
    }

    // Module 标签
    var modText = doc.doc_module || doc.modules || '';
    if (modText) {
      var modTag = document.createElement('span');
      modTag.className = 'file-card-tag tag-mod';
      modTag.textContent = modText.length > 20 ? modText.substring(0, 20) + '...' : modText;
      metaDiv.appendChild(modTag);
    }

    // 创建时间
    var timeDiv = document.createElement('div');
    timeDiv.className = 'file-card-time';
    timeDiv.textContent = doc.created_at || '';

    infoDiv.appendChild(nameDiv);
    infoDiv.appendChild(metaDiv);
    infoDiv.appendChild(timeDiv);

    card.appendChild(checkWrap);
    card.appendChild(iconDiv);
    card.appendChild(infoDiv);

    // 点击卡片主体跳转到三层网页编辑
    card.addEventListener('click', function () {
      window.location.href = 'cli-doc.html?id=' + doc.id;
    });

    return card;
  }

  // ============================================================
  // 9. 删除按钮 — 删除选中的文档（自定义弹窗）
  // ============================================================

  var btnDelete = document.getElementById('btn-delete');
  var deleteModal = document.getElementById('deleteConfirmModal');
  var deleteMsg = document.getElementById('deleteConfirmMsg');
  var deleteOkBtn = document.getElementById('deleteConfirmOk');
  var deleteCancelBtn = document.getElementById('deleteConfirmCancel');
  var deleteCloseBtn = document.getElementById('deleteConfirmClose');

  function closeDeleteModal() {
    if (deleteModal) deleteModal.style.display = 'none';
  }

  if (deleteCancelBtn) deleteCancelBtn.addEventListener('click', closeDeleteModal);
  if (deleteCloseBtn) deleteCloseBtn.addEventListener('click', closeDeleteModal);

  if (btnDelete) {
    btnDelete.addEventListener('click', function () {
      if (selectedDocIds.size === 0) {
        alert('请先勾选要删除的文件');
        return;
      }

      // 显示自定义确认弹窗
      var count = selectedDocIds.size;
      if (deleteMsg) deleteMsg.textContent = '确定删除选中的 ' + count + ' 个文件？';
      if (deleteModal) deleteModal.style.display = 'flex';
    });
  }

  if (deleteOkBtn) {
    deleteOkBtn.addEventListener('click', function () {
      closeDeleteModal();

      var ids = Array.from(selectedDocIds);
      var promises = ids.map(function (id) {
        return API.deleteDocument(id);
      });

      Promise.all(promises).then(function () {
        selectedDocIds.clear();
        loadDocumentList();
      }).catch(function (err) {
        alert('部分删除失败：' + err.message);
        loadDocumentList();
      });
    });
  }
  // ============================================================
  // 10. 全选按钮
  // ============================================================

  if (selectAllCheckbox) {
    selectAllCheckbox.addEventListener('change', function () {
      var isChecked = selectAllCheckbox.checked;
      var cards = fileListContainer.querySelectorAll('.file-card');

      cards.forEach(function (card) {
        var cb = card.querySelector('.file-checkbox');
        var docId = parseInt(card.getAttribute('data-doc-id'));
        if (cb) cb.checked = isChecked;

        if (isChecked) {
          selectedDocIds.add(docId);
          card.classList.add('selected');
        } else {
          selectedDocIds.delete(docId);
          card.classList.remove('selected');
        }
      });
    });
  }

  // 页面加载时自动加载列表
  loadDocumentList();
});
