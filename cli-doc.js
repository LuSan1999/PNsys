// ========== 三层网页 — 文档详情脚本 ==========

document.addEventListener('DOMContentLoaded', function () {

    // ============================================================
    // 1. 颜色映射
    // ============================================================

    var COLOR_MAP = {
        '浅蓝': 'cell-color-lightblue',
        '浅橙': 'cell-color-lightorange',
        '浅绿': 'cell-color-lightgreen',
        '浅粉': 'cell-color-lightpink',
        '浅紫': 'cell-color-lightpurple',
        '浅青': 'cell-color-lightcyan',
        '浅黄': 'cell-color-lightyellow',
        '浅灰': 'cell-color-lightgray'
    };

    // ============================================================
    // 2. Product 弹窗数据 — 50 个华为路由器交换机
    // ============================================================

    var PRODUCT_DATA = (function () {
        var items = [];

        // 首项：Common，无小项
        items.push({ value: 'Common', label: 'Common', subs: [] });

        // 华为产品分组（49 个产品，每个 3 个子型号）
        var products = [
            // S 系列接入交换机
            ['S5700', ['S5700-28C-EI', 'S5700-52C-EI', 'S5700-28C-SI']],
            ['S5720', ['S5720-32X-EI', 'S5720-56C-EI', 'S5720-36C-EI']],
            ['S5730', ['S5730-48C-SI', 'S5730-68C-SI', 'S5730-60C-HI']],
            ['S5731', ['S5731-H24T4XC', 'S5731-H48T4XC', 'S5731-S24P4X']],
            ['S5735', ['S5735-L24P4X', 'S5735-L48T4X', 'S5735-S24T4X']],
            // S 系列汇聚交换机
            ['S6700', ['S6700-24-EI', 'S6700-48-EI', 'S6700-48-SI']],
            ['S6720', ['S6720-30C-EI', 'S6720-54C-EI', 'S6720-26Q-SI']],
            ['S6730', ['S6730-H24X4Y4C', 'S6730-H48X6C', 'S6730-S24X6Q']],
            ['S7700', ['S7703', 'S7706', 'S7712']],
            ['S9700', ['S9703', 'S9706', 'S9712']],
            // CE 数据中心交换机
            ['CE5800', ['CE5855-48T4S2Q-EI', 'CE5855-24T4S2Q-EI', 'CE5810-48T4S-EI']],
            ['CE6800', ['CE6810-48S4Q-EI', 'CE6810-24S2Q-LI', 'CE6810-48S-LI']],
            ['CE6850', ['CE6850-48S6Q-HI', 'CE6850-48T6Q-HI', 'CE6851-48S6Q-HI']],
            ['CE6860', ['CE6860-48S8CQ-EI', 'CE6860-48T6CQ-EI', 'CE6863-48S6CQ']],
            ['CE6870', ['CE6870-48S6CQ-EI', 'CE6870-24S6CQ-EI', 'CE6875-48T6CQ']],
            // CE 高端交换机
            ['CE8800', ['CE8850-64CQ-EI', 'CE8860-4C-EI', 'CE8861-4C-EI']],
            ['CE12800', ['CE12804', 'CE12808', 'CE12816']],
            ['CE12800E', ['CE12804E', 'CE12808E', 'CE12812E']],
            ['CE16800', ['CE16804', 'CE16808', 'CE16816']],
            // NE 核心路由器
            ['NE40E', ['NE40E-X3', 'NE40E-X8', 'NE40E-X16']],
            ['NE40E-M', ['NE40E-M2K', 'NE40E-M4', 'NE40E-M8']],
            ['NE20E', ['NE20E-S4', 'NE20E-S8', 'NE20E-S16']],
            ['NE05E', ['NE05E-SJ', 'NE05E-SK', 'NE05E-SG']],
            ['NE08E', ['NE08E-S3', 'NE08E-S6', 'NE08E-S9']],
            // NE 新一代路由器
            ['NE8000-F1A', ['NE8000-F1A-8H20Q', 'NE8000-F1A-4H10Q', 'NE8000-F1A-16H40Q']],
            ['NE8000-M1A', ['NE8000-M1A-Base', 'NE8000-M1A-Plus', 'NE8000-M1A-Pro']],
            ['NE8000-M4', ['NE8000-M4-Base', 'NE8000-M4-Plus', 'NE8000-M4-Pro']],
            ['NE8000-M8', ['NE8000-M8-Base', 'NE8000-M8-Plus', 'NE8000-M8-Pro']],
            ['NE8000-M14', ['NE8000-M14-Base', 'NE8000-M14-Plus', 'NE8000-M14-Pro']],
            // AR 企业路由器
            ['AR161', ['AR161-S', 'AR161W-S', 'AR161FGW-L']],
            ['AR169', ['AR169FGW-L', 'AR169FVGW-L', 'AR169EGW-L']],
            ['AR1200', ['AR1220C', 'AR1220E', 'AR1220V']],
            ['AR2200', ['AR2220E', 'AR2240C', 'AR2204-27GE']],
            ['AR3200', ['AR3260', 'AR3260E', 'AR3260-100E']],
            // AR 高端
            ['AR6100', ['AR6120', 'AR6121', 'AR6140-16G4XG']],
            ['AR6200', ['AR6280', 'AR6280-H', 'AR6280-S']],
            ['AR6300', ['AR6300-S', 'AR6300-H', 'AR6302-H']],
            ['AR8700', ['AR8700-12', 'AR8700-20', 'AR8700-40']],
            // USG 防火墙
            ['USG2000', ['USG2110-F', 'USG2130-F', 'USG2160-F']],
            ['USG6300', ['USG6305', 'USG6310', 'USG6320']],
            ['USG6500', ['USG6510-SJF', 'USG6530-D', 'USG6555']],
            ['USG6600', ['USG6615', 'USG6625', 'USG6635']],
            ['USG9500', ['USG9520', 'USG9560', 'USG9580']],
            // 其他
            ['ATN910C', ['ATN910C-G', 'ATN910C-H', 'ATN910C-F']],
            ['ATN950B', ['ATN950B-H', 'ATN950B-G', 'ATN950B-F']],
            ['CX600', ['CX600-X3', 'CX600-X8', 'CX600-X16']],
            ['NE9000', ['NE9000-4', 'NE9000-8', 'NE9000-20']],
            ['S12700', ['S12704', 'S12708', 'S12712']]
        ];

        for (var i = 0; i < products.length; i++) {
            var p = products[i];
            var subs = [];
            for (var s = 0; s < p[1].length; s++) {
                subs.push({ value: p[1][s], label: p[1][s] });
            }
            items.push({ value: p[0], label: p[0], subs: subs });
        }

        return items;
    })();

    // ============================================================
    // 3b. Feature 弹窗数据 — 50 个资料特性
    // ============================================================

    var FEATURE_DATA = (function () {
        var items = [];
        items.push({ value: 'Common', label: 'Common', subs: [] });
        var features = [
            ['ACL', ['Basic-ACL', 'Advanced-ACL', 'Ethernet-Frame-Filter']],
            ['ARP', ['ARP-Security', 'ARP-Proxy', 'Gratuitous-ARP']],
            ['Authentication', ['802.1X', 'MAC-Auth', 'Portal-Auth']],
            ['BFD', ['BFD-for-BGP', 'BFD-for-OSPF', 'BFD-for-Static']],
            ['BGP', ['BGP4', 'BGP4-Plus', 'BGP-EVPN']],
            ['DHCP', ['DHCP-Server', 'DHCP-Relay', 'DHCP-Snooping']],
            ['DNS', ['DNS-Client', 'DNS-Proxy', 'DDNS']],
            ['ERPS', ['ERPS-Ring', 'ERPS-Subring', 'ERPS-TC']],
            ['EVPN', ['EVPN-VPLS', 'EVPN-VXLAN', 'EVPN-MPLS']],
            ['FTP', ['FTP-Server', 'FTP-Client', 'SFTP']],
            ['GRE', ['GRE-Tunnel', 'GRE-over-IPSec', 'MGRE']],
            ['IGMP', ['IGMPv1', 'IGMPv2', 'IGMPv3']],
            ['Interface', ['Physical-IF', 'Loopback-IF', 'VLANIF']],
            ['IPSec', ['IPSec-Policy', 'IPSec-SA', 'IKE']],
            ['IPv6', ['IPv6-Basic', 'IPv6-ND', 'IPv6-ACL']],
            ['ISIS', ['ISIS-Level1', 'ISIS-Level2', 'ISIS-Metric']],
            ['L2Protocol', ['LLDP', 'STP', 'RSTP']],
            ['LACP', ['Static-Trunk', 'LACP-Trunk', 'Eth-Trunk']],
            ['License', ['License-Activate', 'License-Deactivate', 'License-Transfer']],
            ['Logging', ['Log-Host', 'Log-Filter', 'Log-Buffer']],
            ['MAC', ['MAC-Table', 'MAC-Limit', 'MAC-Flapping']],
            ['MPLS', ['MPLS-Basic', 'MPLS-TE', 'MPLS-VPN']],
            ['Multicast', ['PIM-SM', 'PIM-DM', 'MSDP']],
            ['NAT', ['Source-NAT', 'Destination-NAT', 'NAT-Server']],
            ['NTP', ['NTP-Server', 'NTP-Client', 'NTP-Peer']],
            ['OSPF', ['OSPFv2', 'OSPFv3', 'OSPF-Stub']],
            ['PBR', ['PBR-IPv4', 'PBR-IPv6', 'PBR-Redirect']],
            ['PoE', ['PoE-Standard', 'PoE-Plus', 'PoE-Management']],
            ['QoS', ['Traffic-Policy', 'Traffic-Shaping', 'Congestion-Avoidance']],
            ['RADIUS', ['RADIUS-Auth', 'RADIUS-Acct', 'RADIUS-CoA']],
            ['RIP', ['RIPv1', 'RIPv2', 'RIPng']],
            ['SNMP', ['SNMPv1', 'SNMPv2c', 'SNMPv3']],
            ['SSH', ['SSH-Server', 'SSH-Client', 'SFTP-Server']],
            ['Stack', ['Stack-Member', 'Stack-Link', 'Stack-MAD']],
            ['Syslog', ['Syslog-Server', 'Syslog-Source', 'Syslog-Filter']],
            ['TACACS', ['TACACS-Auth', 'TACACS-Acct', 'TACACS-Author']],
            ['Telnet', ['Telnet-Server', 'Telnet-Client', 'VTY-Config']],
            ['TRILL', ['TRILL-Basic', 'TRILL-Nickname', 'TRILL-Multicast']],
            ['Tunnel', ['GRE-Tunnel', 'IPSec-Tunnel', 'VXLAN-Tunnel']],
            ['URPF', ['Strict-URPF', 'Loose-URPF', 'URPF-Default']],
            ['VLAN', ['VLAN-Basic', 'VLAN-Mapping', 'Super-VLAN']],
            ['VPN', ['L3VPN', 'L2VPN', 'VPLS']],
            ['VRRP', ['VRRPv2', 'VRRPv3', 'VRRP-Track']],
            ['VXLAN', ['VXLAN-Tunnel', 'VXLAN-Gateway', 'VXLAN-ARP']],
            ['Watchdog', ['Port-Detect', 'Link-Monitor', 'CPU-Defend']],
            ['WebUI', ['Web-Server', 'Web-Auth', 'REST-API']],
            ['WLAN', ['AP-Management', 'Radio-Config', 'WLAN-Security']],
            ['Y1731', ['Y1731-MEP', 'Y1731-MIP', 'Y1731-LM']],
            ['Netconf', ['Netconf-Server', 'YANG-Model', 'Netconf-SSH']]
        ];
        for (var i = 0; i < features.length; i++) {
            var f = features[i];
            var subs = [];
            for (var s = 0; s < f[1].length; s++) {
                subs.push({ value: f[1][s], label: f[1][s] });
            }
            items.push({ value: f[0], label: f[0], subs: subs });
        }
        return items;
    })();

    // ============================================================
    // 3c. 弹窗数据源映射
    // ============================================================

    var MODAL_SOURCE = {
        '函数名': { title: '函数列表', data: typeof MODAL_DATA !== 'undefined' ? MODAL_DATA.functions : [] },
        '视图': { title: '视图列表', data: typeof MODAL_DATA !== 'undefined' ? MODAL_DATA.views : [] },
        '模组': { title: '选择模组', data: typeof MODAL_DATA !== 'undefined' ? MODAL_DATA.modules : [] },
        'product 弹窗': { title: '产品', data: PRODUCT_DATA },
        'Feature 弹窗': { title: '资料Feature', data: FEATURE_DATA }
    };

    // 导入字段映射：格式命令中的 <Name> 对应文档数据中的字段
    var IMPORT_MAP = {
        '函数名': 'functions',
        '模组': 'modules',
        '文件名': 'filename'
    };

    // ============================================================
    // 4. 表单定义（从 三层网页制作.md 解析）
    // ============================================================

    var DOC_FORMS = [
        {
            name: '基础信息',
            layout: 'lr',   // >>>>>>>>>> 左右排列
            rows: [
                [
                    { label: 'Name', color: '浅蓝', input: '<文件名>', field: 'doc_name' },
                    { label: 'Name Alia', color: '浅蓝', input: 'direct', field: 'doc_name_alia' }
                ],
                [
                    { label: 'Function', color: '浅蓝', input: '<函数名>', field: 'doc_function' },
                    { label: 'Module', color: '浅蓝', input: '<模组>', field: 'doc_module' }
                ],
                [
                    { label: 'Product', color: '浅蓝', input: 'product 弹窗', field: 'doc_product' }
                ],
                [
                    { label: 'Feature', color: '浅蓝', input: 'Feature 弹窗', field: 'doc_feature' }
                ]
            ]
        },
        {
            name: 'Name Alia',
            layout: 'tb',   // <<<<<<<<<< 上下排列
            rows: [
                [
                    { label: 'Name Alia(In Chinese)', color: '浅蓝', input: 'direct', field: 'doc_name_alia_cn' },
                    { label: 'Name Alia(In English)', color: '浅蓝', input: 'direct', field: 'doc_name_alia_en' },
                    { label: 'Product', color: '浅蓝', input: 'product 弹窗', field: 'doc_product_alia' }
                ]
            ]
        },
        {
            name: 'VIST模块',
            layout: 'dynamic',  // <<<<<<<<<<>>>>>>>>> 动态行表单
            columns: [
                { label: 'VIST模块名称', color: '浅蓝' },
                { label: 'Product', color: '浅蓝' },
                { label: 'Support Product', color: '浅蓝' }
            ],
            editFields: [
                { label: 'VIST模块名称', key: 'vist_name', input: 'direct' },
                { label: 'Product', key: 'product', input: 'product 弹窗' },
                { label: 'Support Product', key: 'support_product', input: 'product 弹窗' }
            ],
            field: 'vist_modules'
        },
        {
            name: 'Cmd Key特性',
            layout: 'dynamic',
            columns: [
                { label: '索引', color: '浅蓝' },
                { label: 'Cmd Key', color: '浅蓝' },
                { label: 'Parameter Type', color: '浅蓝' },
                { label: 'Parameter Range', color: '浅蓝' },
                { label: 'Default Value', color: '浅蓝' },
                { label: '中文帮助', color: '浅蓝' },
                { label: '英文帮助', color: '浅蓝' },
                { label: 'Product', color: '浅蓝' }
            ],
            editFields: [
                { label: '索引', key: 'index', input: 'direct' },
                { label: 'Cmd Key', key: 'cmd_key', input: 'direct' },
                { label: 'Parameter Type', key: 'param_type', input: 'direct' },
                { label: 'Parameter Range', key: 'param_range', input: 'direct' },
                { label: 'Default Value', key: 'default_value', input: 'direct' },
                { label: '中文帮助', key: 'help_cn', input: 'direct' },
                { label: '英文帮助', key: 'help_en', input: 'direct' },
                { label: 'Product', key: 'product', input: 'product 弹窗' }
            ],
            field: 'cmd_key_features'
        },
        {
            name: 'Cmd Line',
            layout: 'dynamic',
            columns: [
                { label: 'Cmd Line', color: '浅蓝' },
                { label: 'Product', color: '浅蓝' }
            ],
            editFields: [
                { label: 'Cmd Line', key: 'cmd_line', input: 'direct' },
                { label: 'Product', key: 'product', input: 'product 弹窗' }
            ],
            field: 'cmd_lines'
        },
        {
            name: 'VIEW',
            layout: 'dynamic',
            columns: [
                { label: 'VIEW名称', color: '浅蓝' },
                { label: '设备中的View名称', color: '浅蓝' },
                { label: 'Product', color: '浅蓝' },
                { label: 'Feature', color: '浅蓝' }
            ],
            editFields: [
                { label: 'VIEW名称', key: 'view_name', input: 'direct' },
                { label: '设备中的View名称', key: 'device_view_name', input: 'direct' },
                { label: 'Product', key: 'product', input: 'product 弹窗' },
                { label: 'Feature', key: 'feature', input: 'Feature 弹窗' }
            ],
            field: 'view_modules',
            autoFill: [
                { from: 'device_view_name', sourceForm: 'vist_modules', sourceKey: 'vist_name' },
                { from: 'product', sourceForm: 'vist_modules', sourceKey: 'product' },
                { from: 'feature', sourceField: 'doc_feature' }
            ]
        }
    ];

    // ============================================================
    // 5. 页面初始化
    // ============================================================

    var docId = new URLSearchParams(window.location.search).get('id');
    var formValues = {};

    if (docId) {
        API.getDocument(docId).then(function (doc) {
            document.getElementById('docTitle').textContent = doc.filename || '文档详情';
            document.title = (doc.filename || '文档详情') + ' - PNSYS';

            // 合并基础字段
            formValues = {
                doc_name: doc.doc_name || '',
                doc_name_alia: '',
                doc_function: doc.doc_function || doc.functions || '',
                doc_module: doc.doc_module || doc.modules || '',
                doc_product: '',
                doc_feature: '',
                doc_name_alia_cn: '',
                doc_name_alia_en: '',
                doc_product_alia: '',
                vist_modules: [],
                cmd_key_features: [],
                cmd_lines: [],
                view_modules: []
            };

            // 从 form_data 解析并覆盖
            if (doc.form_data) {
                try {
                    var saved = typeof doc.form_data === 'string' ? JSON.parse(doc.form_data) : doc.form_data;
                    for (var key in saved) {
                        formValues[key] = saved[key];
                    }
                } catch (e) { /* ignore parse error */ }
            }

            // 保留二层导入字段
            formValues.functions = doc.functions || '';
            formValues.modules = doc.modules || '';
            formValues.filename = doc.filename || '';

            renderAllForms();
        }).catch(function () {
            renderAllForms();
        });
    } else {
        renderAllForms();
    }

    // ============================================================
    // 6. 渲染所有表单
    // ============================================================

    function renderAllForms() {
        var container = document.getElementById('docFormsContainer');
        if (!container) return;
        container.innerHTML = '';

        for (var f = 0; f < DOC_FORMS.length; f++) {
            container.appendChild(createCollapsiblePanel(DOC_FORMS[f]));
        }
    }

    // ============================================================
    // 7. 可折叠面板
    // ============================================================

    function createCollapsiblePanel(form) {
        var panel = document.createElement('div');
        panel.className = 'collapsible-panel';

        var toggle = document.createElement('div');
        toggle.className = 'panel-toggle expanded';
        toggle.innerHTML = '<span class="toggle-icon">▶</span> ' + escapeHtml(form.name);
        panel.appendChild(toggle);

        var content = document.createElement('div');
        content.className = 'panel-content open';

        if (form.layout === 'dynamic') {
            content.appendChild(createDynamicTable(form));
        } else if (form.layout === 'tb') {
            content.appendChild(createVerticalFormTable(form.rows));
        } else {
            content.appendChild(createHorizontalFormTable(form.rows));
        }
        panel.appendChild(content);

        toggle.addEventListener('click', function () {
            var isOpen = content.classList.contains('open');
            if (isOpen) {
                content.classList.remove('open');
                toggle.classList.remove('expanded');
            } else {
                content.classList.add('open');
                toggle.classList.add('expanded');
            }
        });

        return panel;
    }

    // ============================================================
    // 8. 左右排列表单 (>>>>>>>>>> )
    // ============================================================

    function createHorizontalFormTable(rows) {
        var table = document.createElement('table');
        table.className = 'doc-form-table';

        for (var r = 0; r < rows.length; r++) {
            var rowItems = rows[r];
            var tr = document.createElement('tr');

            for (var c = 0; c < rowItems.length; c++) {
                var item = rowItems[c];

                var tdLabel = document.createElement('td');
                tdLabel.className = 'cell-label ' + (COLOR_MAP[item.color] || '');
                tdLabel.textContent = item.label;
                tr.appendChild(tdLabel);

                var tdValue = document.createElement('td');
                tdValue.className = 'cell-value';
                tdValue.appendChild(createInputCell(item));
                tr.appendChild(tdValue);
            }

            table.appendChild(tr);
        }

        return table;
    }

    // ============================================================
    // 9. 上下排列表单 (<<<<<<<<<< )
    // ============================================================

    function createVerticalFormTable(rows) {
        var wrapper = document.createElement('div');
        wrapper.className = 'doc-form-vertical';

        for (var r = 0; r < rows.length; r++) {
            var rowItems = rows[r];
            var row = document.createElement('div');
            row.className = 'doc-form-vertical-row';

            for (var c = 0; c < rowItems.length; c++) {
                var item = rowItems[c];
                var col = document.createElement('div');
                col.className = 'doc-form-vertical-item';

                var labelDiv = document.createElement('div');
                labelDiv.className = 'cell-label ' + (COLOR_MAP[item.color] || '');
                labelDiv.textContent = item.label;
                col.appendChild(labelDiv);

                var valueDiv = document.createElement('div');
                valueDiv.className = 'cell-value';
                valueDiv.appendChild(createInputCell(item));
                col.appendChild(valueDiv);

                row.appendChild(col);
            }

            wrapper.appendChild(row);
        }

        return wrapper;
    }

    // ============================================================
    // 10. 输入单元工厂
    // ============================================================

    function createInputCell(item) {
        var inputWay = item.input;

        // 规则 1：direct → 直接输入框
        if (inputWay === 'direct') {
            return createDirectInput(item);
        }

        // 规则 2：<Name> → 导入二层数据（只读显示）
        if (inputWay.charAt(0) === '<' && inputWay.charAt(inputWay.length - 1) === '>') {
            var importKey = inputWay.slice(1, -1);
            return createImportDisplay(item, importKey);
        }

        // 规则 3：其他 → 笔标识符弹窗选择
        return createSelectorInput(item);
    }

    // ============================================================
    // 11. 直接输入
    // ============================================================

    function createDirectInput(item) {
        var input = document.createElement('input');
        input.type = 'text';
        input.className = 'doc-input';
        input.placeholder = '请输入' + item.label + '...';
        input.setAttribute('data-field', item.field);

        if (formValues[item.field]) {
            input.value = formValues[item.field];
        }

        input.addEventListener('input', function () {
            formValues[item.field] = input.value;
        });

        return input;
    }

    // ============================================================
    // 12. 导入显示（从二层数据导入，只读）
    // ============================================================

    function createImportDisplay(item, importKey) {
        var wrapper = document.createElement('div');
        wrapper.className = 'doc-import-display';

        var docField = IMPORT_MAP[importKey];
        var val = docField && formValues[docField] ? formValues[docField] : '';

        // 同步到 formValues
        formValues[item.field] = val;

        if (val) {
            var tags = val.split(',');
            for (var i = 0; i < tags.length; i++) {
                var tag = tags[i].trim();
                if (tag) {
                    var span = document.createElement('span');
                    span.className = 'doc-import-tag';
                    span.textContent = tag;
                    wrapper.appendChild(span);
                }
            }
        } else {
            var empty = document.createElement('span');
            empty.className = 'doc-import-empty';
            empty.textContent = '（从二层 ' + importKey + ' 导入）';
            wrapper.appendChild(empty);
        }

        return wrapper;
    }

    // ============================================================
    // 13. 弹窗选择器（笔标识符）
    // ============================================================

    function createSelectorInput(item) {
        var wrapper = document.createElement('div');
        wrapper.className = 'doc-selector';

        var display = document.createElement('span');
        display.className = 'doc-selector-display';
        display.id = 'display-' + item.field;

        if (formValues[item.field]) {
            display.textContent = formValues[item.field];
            display.classList.add('has-value');
        } else {
            display.textContent = '未选择';
        }

        var penBtn = document.createElement('button');
        penBtn.className = 'doc-selector-pen';
        penBtn.type = 'button';
        penBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';

        penBtn.addEventListener('click', function () {
            var modalKey = item.input;
            var source = MODAL_SOURCE[modalKey];
            if (source) {
                openDocModal(source.title, source.data, item.field);
            }
        });

        wrapper.appendChild(display);
        wrapper.appendChild(penBtn);
        return wrapper;
    }

    // ============================================================
    // 14. 统一弹窗逻辑（单例复用）
    // ============================================================

    var modal = document.getElementById('docModal');
    var modalTitle = document.getElementById('docModalTitle');
    var modalBody = document.getElementById('docModalBody');
    var modalSearch = document.getElementById('docModalSearch');
    var modalClose = document.getElementById('docModalClose');
    var modalCancel = document.getElementById('docModalCancel');
    var modalConfirm = document.getElementById('docModalConfirm');
    var currentTargetField = null;

    function openDocModal(title, data, targetField) {
        currentTargetField = targetField;
        modalTitle.textContent = title;
        modalSearch.value = '';
        renderModalItems(modalBody, data);

        // 回填已勾选
        var currentVal = formValues[targetField] || '';
        var checkedValues = currentVal ? currentVal.split(', ') : [];
        modalBody.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
            cb.checked = checkedValues.indexOf(cb.value) !== -1;
        });

        modal.classList.add('open');
    }

    function closeDocModal() {
        modal.classList.remove('open');
        currentTargetField = null;
    }

    function renderModalItems(container, items) {
        container.innerHTML = '';

        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            var group = document.createElement('div');
            group.className = 'checkbox-group';

            var header = document.createElement('div');
            header.className = 'checkbox-group-header';

            var cb = document.createElement('input');
            cb.type = 'checkbox';
            cb.className = 'group-checkbox';
            cb.value = item.value;

            header.appendChild(cb);

            // 有子项才显示 + 展开按钮
            if (item.subs && item.subs.length > 0) {
                var toggle = document.createElement('span');
                toggle.className = 'expand-toggle';
                toggle.textContent = '+';
                header.appendChild(toggle);
            }

            var labelText = document.createElement('span');
            labelText.className = 'group-label';
            labelText.textContent = item.label;
            header.appendChild(labelText);

            group.appendChild(header);

            // 小项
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

    // 弹窗关闭
    modalClose.addEventListener('click', closeDocModal);
    modalCancel.addEventListener('click', closeDocModal);
    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeDocModal();
    });

    // 弹窗确认（初始绑定，后续被 modalConfirmHandler 替换）
    // 见第 16 节中的统一确认逻辑

    // 弹窗搜索
    modalSearch.addEventListener('input', function () {
        var keyword = modalSearch.value.trim().toLowerCase();

        modalBody.querySelectorAll('.checkbox-group').forEach(function (group) {
            var subContainer = group.querySelector('.checkbox-sub-items');
            var toggleBtn = group.querySelector('.expand-toggle');

            if (keyword === '') {
                group.style.display = '';
                if (subContainer) {
                    subContainer.classList.remove('open');
                    if (toggleBtn) { toggleBtn.textContent = '+'; toggleBtn.classList.remove('expanded'); }
                }
                return;
            }

            var headerText = '';
            var headerLabel = group.querySelector('.group-label');
            if (headerLabel) headerText = headerLabel.textContent.trim().toLowerCase();

            var subMatch = false;
            group.querySelectorAll('.checkbox-sub-items .checkbox-item').forEach(function (sub) {
                if (sub.textContent.trim().toLowerCase().indexOf(keyword) !== -1) subMatch = true;
            });

            if (headerText.indexOf(keyword) !== -1 || subMatch) {
                group.style.display = '';
                if (subMatch && subContainer) {
                    subContainer.classList.add('open');
                    if (toggleBtn) { toggleBtn.textContent = '−'; toggleBtn.classList.add('expanded'); }
                }
            } else {
                group.style.display = 'none';
            }
        });
    });

    // ============================================================
    // 15. 动态行表单 (<<<<<<<<<<>>>>>>>>> )
    // ============================================================

    function createDynamicTable(form) {
        var wrapper = document.createElement('div');
        wrapper.className = 'dynamic-table-wrap';

        // 初始化数据数组
        if (!formValues[form.field]) {
            formValues[form.field] = [];
        }
        var rows = formValues[form.field];

        // 顶部工具栏：+ 新增 / 删除全部
        var toolbar = document.createElement('div');
        toolbar.className = 'dynamic-toolbar';

        var addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'dynamic-add-btn';
        addBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> 新增';
        addBtn.addEventListener('click', function () {
            rows.push(createEmptyRow(form.editFields));
            rebuildTable();
        });

        var clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.className = 'dynamic-clear-btn';
        clearBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg> 删除全部';
        clearBtn.addEventListener('click', function () {
            rows.length = 0;
            rebuildTable();
        });

        toolbar.appendChild(addBtn);
        toolbar.appendChild(clearBtn);
        wrapper.appendChild(toolbar);

        // 表头
        var headerRow = document.createElement('div');
        headerRow.className = 'dynamic-header-row';
        var actionHead = document.createElement('div');
        actionHead.className = 'dynamic-cell dynamic-action-head';
        actionHead.textContent = '操作';
        headerRow.appendChild(actionHead);

        for (var h = 0; h < form.columns.length; h++) {
            var headCell = document.createElement('div');
            headCell.className = 'dynamic-cell dynamic-head ' + (COLOR_MAP[form.columns[h].color] || '');
            headCell.textContent = form.columns[h].label;
            headerRow.appendChild(headCell);
        }
        wrapper.appendChild(headerRow);

        // 数据行容器
        var bodyContainer = document.createElement('div');
        bodyContainer.className = 'dynamic-body';
        wrapper.appendChild(bodyContainer);

        function rebuildTable() {
            bodyContainer.innerHTML = '';
            for (var i = 0; i < rows.length; i++) {
                bodyContainer.appendChild(createDataRow(i));
            }
        }

        function createDataRow(index) {
            var rowDiv = document.createElement('div');
            rowDiv.className = 'dynamic-data-row';

            // 操作列：编辑 + 新增 + 删除
            var actionCell = document.createElement('div');
            actionCell.className = 'dynamic-cell dynamic-actions';

            var editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.className = 'dynamic-icon-btn dynamic-edit-btn';
            editBtn.title = '编辑';
            editBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
            editBtn.addEventListener('click', (function (idx) {
                return function () { openEditModal(form, idx, rebuildTable); };
            })(index));

            var insertBtn = document.createElement('button');
            insertBtn.type = 'button';
            insertBtn.className = 'dynamic-icon-btn dynamic-insert-btn';
            insertBtn.title = '插入行';
            insertBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>';
            insertBtn.addEventListener('click', (function (idx) {
                return function () {
                    rows.splice(idx + 1, 0, createEmptyRow(form.editFields));
                    rebuildTable();
                };
            })(index));

            var delBtn = document.createElement('button');
            delBtn.type = 'button';
            delBtn.className = 'dynamic-icon-btn dynamic-del-btn';
            delBtn.title = '删除行';
            delBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';
            delBtn.addEventListener('click', (function (idx) {
                return function () {
                    rows.splice(idx, 1);
                    rebuildTable();
                };
            })(index));

            actionCell.appendChild(editBtn);
            actionCell.appendChild(insertBtn);
            actionCell.appendChild(delBtn);
            rowDiv.appendChild(actionCell);

            // 数据列
            var rowData = rows[index];
            for (var c = 0; c < form.columns.length; c++) {
                var dataCell = document.createElement('div');
                dataCell.className = 'dynamic-cell dynamic-data';
                var key = form.editFields[c].key;
                dataCell.textContent = rowData[key] || '';
                rowDiv.appendChild(dataCell);
            }

            return rowDiv;
        }

        function createEmptyRow(editFields) {
            var obj = {};
            for (var i = 0; i < editFields.length; i++) {
                obj[editFields[i].key] = '';
            }
            return obj;
        }

        rebuildTable();
        return wrapper;
    }

    // ============================================================
    // 16. 编辑弹窗（VIST弹窗等动态行编辑）
    // ============================================================

    var editModal = document.getElementById('editModal');
    var editModalTitle = document.getElementById('editModalTitle');
    var editModalBody = document.getElementById('editModalBody');
    var editModalClose = document.getElementById('editModalClose');
    var editModalCancel = document.getElementById('editModalCancel');
    var editModalConfirm = document.getElementById('editModalConfirm');
    var editCallback = null;
    var editRowIndex = null;
    var editFormRef = null;
    var editTempValues = {};

    function openEditModal(form, rowIndex, callback) {
        editFormRef = form;
        editRowIndex = rowIndex;
        editCallback = callback;
        var rowData = formValues[form.field][rowIndex];
        editTempValues = {};

        editModalTitle.textContent = 'Edit ' + form.name;
        editModalBody.innerHTML = '';

        // 先初始化 editTempValues
        for (var i = 0; i < form.editFields.length; i++) {
            var ef = form.editFields[i];
            editTempValues[ef.key] = rowData[ef.key] || '';
        }

        // 自动填充逻辑（VIEW弹窗等）
        if (form.autoFill && form.autoFill.length > 0) {
            for (var a = 0; a < form.autoFill.length; a++) {
                var rule = form.autoFill[a];
                if (!editTempValues[rule.from]) {
                    if (rule.sourceForm && rule.sourceKey) {
                        var srcArr = formValues[rule.sourceForm];
                        if (srcArr && srcArr.length > 0) {
                            var lastRow = srcArr[srcArr.length - 1];
                            editTempValues[rule.from] = lastRow[rule.sourceKey] || '';
                        }
                    } else if (rule.sourceField) {
                        editTempValues[rule.from] = formValues[rule.sourceField] || '';
                    }
                }
            }
        }

        // 渲染字段
        for (var i = 0; i < form.editFields.length; i++) {
            var ef = form.editFields[i];

            var fieldRow = document.createElement('div');
            fieldRow.className = 'edit-field-row';

            var fieldLabel = document.createElement('label');
            fieldLabel.className = 'edit-field-label';
            fieldLabel.textContent = ef.label + ':';
            fieldRow.appendChild(fieldLabel);

            if (ef.input === 'direct') {
                var inp = document.createElement('input');
                inp.type = 'text';
                inp.className = 'doc-input';
                inp.value = editTempValues[ef.key];
                inp.placeholder = '请输入' + ef.label + '...';
                inp.setAttribute('data-edit-key', ef.key);
                inp.addEventListener('input', (function (k) {
                    return function (e) { editTempValues[k] = e.target.value; };
                })(ef.key));
                fieldRow.appendChild(inp);
            } else {
                // 弹窗选择（如 product 弹窗）
                var selectorWrap = document.createElement('div');
                selectorWrap.className = 'doc-selector';

                var sDisp = document.createElement('span');
                sDisp.className = 'doc-selector-display' + (editTempValues[ef.key] ? ' has-value' : '');
                sDisp.id = 'edit-display-' + ef.key;
                sDisp.textContent = editTempValues[ef.key] || '未选择';

                var sPen = document.createElement('button');
                sPen.type = 'button';
                sPen.className = 'doc-selector-pen';
                sPen.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>';
                sPen.addEventListener('click', (function (fieldKey, modalKey) {
                    return function () {
                        var source = MODAL_SOURCE[modalKey];
                        if (source) {
                            openDocModalForEdit(source.title, source.data, fieldKey);
                        }
                    };
                })(ef.key, ef.input));

                selectorWrap.appendChild(sDisp);
                selectorWrap.appendChild(sPen);
                fieldRow.appendChild(selectorWrap);
            }

            editModalBody.appendChild(fieldRow);
        }

        editModal.classList.add('open');
    }

    function closeEditModal() {
        editModal.classList.remove('open');
        editCallback = null;
        editRowIndex = null;
        editFormRef = null;
    }

    if (editModalClose) editModalClose.addEventListener('click', closeEditModal);
    if (editModalCancel) editModalCancel.addEventListener('click', closeEditModal);
    if (editModal) editModal.addEventListener('click', function (e) {
        if (e.target === editModal) closeEditModal();
    });

    if (editModalConfirm) editModalConfirm.addEventListener('click', function () {
        if (editFormRef && editRowIndex !== null) {
            var rowData = formValues[editFormRef.field][editRowIndex];
            for (var k in editTempValues) {
                rowData[k] = editTempValues[k];
            }
            if (editCallback) editCallback();
        }
        closeEditModal();
    });

    // 从编辑弹窗内部打开选择弹窗
    var editModalTargetKey = null;

    function openDocModalForEdit(title, data, targetKey) {
        editModalTargetKey = targetKey;
        modalTitle.textContent = title;
        modalSearch.value = '';
        renderModalItems(modalBody, data);

        // 回填
        var currentVal = editTempValues[targetKey] || '';
        var checkedValues = currentVal ? currentVal.split(', ') : [];
        modalBody.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
            cb.checked = checkedValues.indexOf(cb.value) !== -1;
        });

        modal.classList.add('open');
    }

    // 修改确认逻辑：区分普通弹窗 vs 编辑弹窗内嵌弹窗
    modalConfirm.removeEventListener('click', modalConfirmHandler);
    function modalConfirmHandler() {
        var checked = [];
        modalBody.querySelectorAll('input[type="checkbox"]:checked').forEach(function (cb) {
            checked.push(cb.value);
        });
        var valStr = checked.length > 0 ? checked.join(', ') : '';

        if (editModalTargetKey) {
            // 来自编辑弹窗
            editTempValues[editModalTargetKey] = valStr;
            var editDisp = document.getElementById('edit-display-' + editModalTargetKey);
            if (editDisp) {
                editDisp.textContent = valStr || '未选择';
                if (valStr) editDisp.classList.add('has-value');
                else editDisp.classList.remove('has-value');
            }
            editModalTargetKey = null;
        } else if (currentTargetField) {
            // 来自普通表单
            formValues[currentTargetField] = valStr;
            var display = document.getElementById('display-' + currentTargetField);
            if (display) {
                display.textContent = valStr || '未选择';
                if (valStr) display.classList.add('has-value');
                else display.classList.remove('has-value');
            }
        }

        closeDocModal();
    }
    modalConfirm.addEventListener('click', modalConfirmHandler);

    // ============================================================
    // 17. 保存
    // ============================================================

    document.getElementById('docSaveBtn').addEventListener('click', function () {
        if (!docId) {
            alert('无法保存：未指定文档 ID');
            return;
        }

        // 收集所有输入框的当前值
        document.querySelectorAll('.doc-input[data-field]').forEach(function (inp) {
            formValues[inp.getAttribute('data-field')] = inp.value;
        });

        var docName = formValues.doc_name || '';
        if (!docName.trim()) {
            alert('请在“信息录入”中填写 Name');
            return;
        }

        // 构建发送给后端的数据
        var payload = {
            doc_name: docName,
            doc_function: formValues.doc_function || '',
            doc_module: formValues.doc_module || '',
            form_data: JSON.stringify(formValues)
        };

        API.updateDocument(docId, payload).then(function () {
            window.location.href = 'cli.html';
        }).catch(function (err) {
            alert('保存失败：' + err.message);
        });
    });

    // ============================================================
    // 工具函数
    // ============================================================

    function escapeHtml(str) {
        var div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }
});

