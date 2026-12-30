# Go 专项审计

- 检查 `error` 是否被忽略、错误是否丢失上下文。
- 检查 `context.Context` 是否从入口正确传递，是否滥用 `context.Background()`。
- 检查 goroutine 是否有退出条件、取消机制和生命周期管理。
- 检查 channel 是否可能永久阻塞、重复关闭或发生发送关闭竞态。
- 检查 map 并发读写、共享 slice 底层数组和数据竞争。
- 检查 Mutex/RWMutex 锁范围、锁顺序和 defer 解锁。
- 检查 `defer` 在循环中的资源累积。
- 检查 `http.Client`、响应体、数据库 Rows、文件和连接是否正确关闭。
- 检查 SQL 事务提交/回滚、连接池上限和慢查询。
- 检查重试、超时、幂等性及 RPC WaitForReady 等调用语义。
- 适当使用 `go test ./...`、`go vet ./...`、race detector 和 benchmark；执行前确认命令不会触发外部副作用。
