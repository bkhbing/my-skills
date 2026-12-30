# project-audit

用于对现有软件项目进行系统性代码审计、Bug 挖掘和工程优化分析的 Skill。默认运行在只读审计模式下，基于代码、测试、配置和可观察证据输出可定位、可验证、可执行的审计报告。

## 目录结构

```text
project-audit/
├── SKILL.md
├── README.md
├── templates/
│   ├── audit-report.md
│   ├── bug-report.md
│   └── optimization-report.md
└── references/
    ├── audit-workflow.md
    ├── architecture-audit.md
    ├── bug-hunting.md
    ├── concurrency-audit.md
    ├── performance-audit.md
    ├── security-audit.md
    └── language-specific/
        ├── go.md
        ├── java.md
        ├── python.md
        └── typescript.md
```

## 核心能力

- **项目理解与范围控制**：先识别架构、入口、关键链路和依赖边界，大型项目按模块或业务链路分批审计。
- **多维度系统审计**：覆盖业务逻辑、Bug 缺陷、架构设计、性能、安全、并发与资源管理、可维护性及工程运维。
- **技术栈专项检查**：按需加载 Go、Java、Python、TypeScript/JavaScript 专项清单。
- **证据验证与误报审查**：区分“已验证”“高可信”“待验证”，去重并排查上层保护与预期设计。
- **标准化报告输出**：结合 `templates/` 输出统一的审计报告、Bug 条目和优化建议。

## 安装

将整个 `project-audit/` 目录复制到所使用 Agent 运行环境支持的 Skill 搜索路径中，并确保目录名为 `project-audit`（也可通过本仓库 `npx github:bkhbing/my-skills project-audit` 安装）。

安装后确认运行环境能识别 `SKILL.md`，并且 Skill 能读取同目录下的 `templates/` 与 `references/` 文件。

## 使用示例

- “对这个仓库做一次只读项目健康检查，重点关注并发安全和数据一致性。”
- “上线前审计这个 Go 服务的支付链路，按模板输出 Bug 和优化报告。”
- “排查当前项目的安全风险和越权漏洞，先不要修改任何代码。”
- “基于代码证据分析这个模块的性能瓶颈，没有基准数据时给出测量方案。”

## 使用约定

- 默认只读审计（Audit Mode），未经明确授权不得修改业务代码、依赖、数据库或 Git 分支。
- 如需编写临时验证脚本或临时测试，必须放在目标仓库外部（例如 `/tmp`）。
- 不编造测试结果、行号、性能收益或复现结论；未实测内容明确标注“尚未实测”。
- 按需加载 `references/` 与 `language-specific/` 文档，不必一次性读取全部文件。
- 原始模板只作为输出规范，不要把项目审计结果写回 `templates/`。

## 文件说明

- `SKILL.md`：角色目标、权限边界、审计流程、报告规范、参考资料索引与完成标准。
- `templates/`：可复用的审计报告、Bug 报告和优化项报告模板。
- `references/`：按需加载的审计工作流、专项检查指南以及语言专项清单。
