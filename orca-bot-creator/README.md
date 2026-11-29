# orca-bot-creator

用于设计和配置 Orca Bot 的工作流 Skill。它通过 Grill 式需求澄清、Skill 选型、权限设计和模板化配置，帮助创建职责清晰、权限可控、易于维护的 Bot。

## 目录结构

```text
orca-bot-creator/
├── SKILL.md
├── README.md
├── templates/
│   ├── SOUL.md
│   └── MEMORY.md
└── references/
    ├── grill-workflow.md
    ├── skill-selection.md
    ├── permission-design.md
    └── orca-operations.md
```

## 核心能力

- **需求澄清**：需求模糊时采用 Grill 式分轮访谈，按问题前沿逐步确认决策。
- **Skill 选型**：区分创建者侧与目标 Bot 侧 Skill，检索候选项并评估其运行契约。
- **权限设计**：区分绝对只读、仅写规划文档和独立 worktree 写代码。
- **模板生成**：从 `templates/SOUL.md` 生成标准五段式 `SOUL.md`；按需使用 MEMORY 模板。
- **交付检查**：核对职责、权限、Skill、模板占位符和部署状态。

## 安装

将整个 `orca-bot-creator/` 目录复制到所使用 Agent 运行环境支持的 Skill 搜索路径中，并确保目录名为 `orca-bot-creator`。不同 Agent/Skill 管理器的安装路径可能不同，请以当前运行环境的 Skill 加载规范为准。

安装后确认运行环境能识别 `SKILL.md`，并且 Skill 能读取同目录下的 `templates/` 与 `references/` 文件。

## 使用示例

- “帮我设计一个只读 Go 代码安全审计 Bot，先把需求问清楚。”
- “把这个代码 Review Skill 封装成独立 Orca Bot，给它最小权限。”
- “规划一个由架构师、开发者和审核员组成的 Orca Bot 小团队。”
- “检查这个 Bot 的 SOUL.md 是否存在权限漏洞，并按标准模板重构。”

## 使用约定

- 需求已经明确时，不要为了访谈而访谈。
- `grill-me` 默认是创建者侧能力，不自动安装到新 Bot。
- 所有未验证的 Orca 配置项都应先核对当前版本，不得把版本相关行为写成永久事实。
- `SOUL.md` 的文字规则不能替代系统层权限控制。
- 原始模板只作为输入，不要覆盖模板文件。

## 文件说明

- `SKILL.md`：触发条件、主要工作流程和执行约束。
- `templates/`：可填充的 Bot 配置模板。
- `references/`：按需加载的访谈、Skill 选型、权限和 Orca 运行规范。
