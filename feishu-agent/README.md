# 1娃飞书智能体
- 飞书企业自建应用「1娃」，VM 长连接路线（lark-oapi 订阅 im.message.receive_v1）
- 本机代码在 Muse 工作区 ~/workspace/feishu-agent/（bot.py + 看门狗 hook），凭证只存本机 .env(600)，不进仓库
- Supabase 项目「1wa」后端表：1wa_memo / 1wa_scheduled_task / 1wa_feishu_command_log / 1wa_url_cache（RLS 已开）
- 规则：机器人消息丢弃、群聊须 @、含「撤回」忽略、message_id 去重
