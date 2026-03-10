// ========== PNSYS API 工具模块 ==========
// 封装前端与 Flask 后端的通信

const API = {
    BASE: '/api',

    /**
     * 通用请求方法
     */
    async _request(endpoint, options = {}) {
        const url = this.BASE + endpoint;
        const config = {
            headers: { 'Content-Type': 'application/json' },
            ...options
        };

        try {
            const response = await fetch(url, config);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || '请求失败');
            }
            return data;
        } catch (error) {
            console.error(`[API] ${options.method || 'GET'} ${url} 失败:`, error);
            throw error;
        }
    },

    // ---- 文档 CRUD ----

    /** 获取所有文档 */
    async getDocuments() {
        return this._request('/documents');
    },

    /** 创建文档 */
    async createDocument(data) {
        return this._request('/documents', {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },

    /** 获取单个文档 */
    async getDocument(id) {
        return this._request('/documents/' + id);
    },

    /** 更新文档 */
    async updateDocument(id, data) {
        return this._request('/documents/' + id, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },

    /** 删除文档 */
    async deleteDocument(id) {
        return this._request('/documents/' + id, {
            method: 'DELETE'
        });
    }
};
