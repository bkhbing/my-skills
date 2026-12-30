# TypeScript / JavaScript 专项审计

- 检查 `any`、类型断言和非空断言是否掩盖运行时风险。
- 检查 Promise 是否遗漏 await、异常是否未处理。
- 检查异步竞态、过期响应覆盖新状态和重复提交。
- 检查事件监听器、订阅、定时器和 observer 是否清理。
- 检查组件生命周期、状态闭包和依赖数组。
- 检查 XSS、危险 DOM API、URL 跳转和不可信 HTML。
- 检查权限逻辑是否仅依赖前端控制。
- 检查缓存、状态持久化和多标签页同步。
- 适当使用项目现有 lint、typecheck、test 和 build 命令。
