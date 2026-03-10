// ========== CLI 弹窗选项数据 ==========
// 每个弹窗 100 个选项（10 组 × 10 项），每个选项带 3 个小项

var MODAL_DATA = (function () {
    /**
     * 从分组定义生成完整选项列表
     * @param {Array} groups - [[prefix, [items...]], ...]
     * @param {Array} subSuffixes - 小项后缀
     * @returns {Array} [{ value, label, subs: [{ value, label }] }]
     */
    function build(groups, subSuffixes) {
        var items = [];
        for (var g = 0; g < groups.length; g++) {
            var prefix = groups[g][0];
            var names = groups[g][1];
            for (var i = 0; i < names.length; i++) {
                var fullName = prefix + '_' + names[i];
                var subs = [];
                for (var s = 0; s < subSuffixes.length; s++) {
                    var subName = fullName + '_' + subSuffixes[s];
                    subs.push({ value: subName, label: subName });
                }
                items.push({ value: fullName, label: fullName, subs: subs });
            }
        }
        return items;
    }

    // ---- 函数列表：100 个函数（10 组 × 10），每个函数 3 个小项 ----
    var functions = build([
        ['cli', ['parse', 'execute', 'validate', 'format', 'prompt', 'history', 'complete', 'suggest', 'help', 'version']],
        ['cmd', ['register', 'dispatch', 'queue', 'batch', 'undo', 'redo', 'chain', 'pipe', 'alias', 'macro']],
        ['sys', ['init', 'shutdown', 'restart', 'monitor', 'status', 'config', 'update', 'backup', 'restore', 'diagnose']],
        ['net', ['connect', 'disconnect', 'send', 'receive', 'ping', 'trace', 'resolve', 'bind', 'listen', 'forward']],
        ['sec', ['encrypt', 'decrypt', 'auth', 'verify', 'hash', 'sign', 'token', 'cert', 'audit', 'policy']],
        ['io', ['read', 'write', 'open', 'close', 'seek', 'flush', 'buffer', 'stream', 'pipe', 'redirect']],
        ['cfg', ['load', 'save', 'merge', 'validate', 'export', 'import', 'reset', 'watch', 'sync', 'migrate']],
        ['log', ['info', 'warn', 'error', 'debug', 'trace', 'rotate', 'archive', 'filter', 'format', 'output']],
        ['db', ['connect', 'query', 'insert', 'update', 'delete', 'migrate', 'backup', 'index', 'transaction', 'sync']],
        ['task', ['create', 'run', 'pause', 'resume', 'cancel', 'schedule', 'priority', 'monitor', 'retry', 'notify']]
    ], ['param', 'return', 'handler']);

    // ---- 视图列表：100 个视图（10 组 × 10），每个视图 3 个小项 ----
    var views = build([
        ['list', ['default', 'compact', 'detailed', 'grouped', 'sorted', 'filtered', 'paginated', 'virtual', 'nested', 'tree']],
        ['table', ['basic', 'sortable', 'editable', 'resizable', 'striped', 'bordered', 'hover', 'fixed', 'responsive', 'pivot']],
        ['form', ['create', 'edit', 'search', 'filter', 'wizard', 'inline', 'modal', 'floating', 'dynamic', 'validation']],
        ['card', ['basic', 'media', 'action', 'expandable', 'horizontal', 'overlay', 'profile', 'pricing', 'timeline', 'stat']],
        ['chart', ['line', 'bar', 'pie', 'scatter', 'area', 'radar', 'gauge', 'heatmap', 'funnel', 'treemap']],
        ['panel', ['info', 'status', 'settings', 'console', 'preview', 'detail', 'split', 'tabbed', 'collapsible', 'floating']],
        ['grid', ['basic', 'masonry', 'gallery', 'dashboard', 'layout', 'responsive', 'flex', 'auto', 'fixed', 'fluid']],
        ['tree', ['basic', 'checkbox', 'draggable', 'lazy', 'search', 'virtual', 'editable', 'context', 'connected', 'flat']],
        ['dialog', ['alert', 'confirm', 'prompt', 'form', 'gallery', 'video', 'drawer', 'fullscreen', 'nested', 'sheet']],
        ['nav', ['sidebar', 'breadcrumb', 'pagination', 'tabs', 'steps', 'menu', 'toolbar', 'header', 'footer', 'minimap']]
    ], ['render', 'update', 'destroy']);

    // ---- 选择模组：100 个模组（10 组 × 10），每个模组 3 个小项 ----
    var modules = build([
        ['core', ['kernel', 'runtime', 'scheduler', 'memory', 'process', 'thread', 'event', 'signal', 'timer', 'loader']],
        ['network', ['tcp', 'udp', 'http', 'websocket', 'dns', 'ssl', 'proxy', 'firewall', 'vpn', 'snmp']],
        ['security', ['auth', 'rbac', 'oauth', 'jwt', 'ldap', 'saml', 'mfa', 'encrypt', 'audit', 'waf']],
        ['storage', ['file', 'block', 'object', 'cache', 'queue', 'database', 'archive', 'cdn', 'backup', 'sync']],
        ['interface', ['rest', 'grpc', 'graphql', 'soap', 'rpc', 'mqtt', 'amqp', 'kafka', 'redis', 'zeromq']],
        ['protocol', ['bgp', 'ospf', 'mpls', 'vxlan', 'ipsec', 'gre', 'stp', 'lacp', 'lldp', 'bfd']],
        ['service', ['discovery', 'registry', 'gateway', 'mesh', 'monitor', 'config', 'logger', 'tracer', 'health', 'circuit']],
        ['driver', ['ethernet', 'wireless', 'serial', 'usb', 'pci', 'gpio', 'i2c', 'spi', 'uart', 'can']],
        ['plugin', ['auth', 'log', 'cache', 'compress', 'encrypt', 'format', 'validate', 'transform', 'notify', 'schedule']],
        ['util', ['json', 'xml', 'csv', 'yaml', 'regex', 'crypto', 'compress', 'encode', 'template', 'math']]
    ], ['init', 'load', 'unload']);

    return {
        functions: functions,
        views: views,
        modules: modules
    };
})();
