# 设备资料

tag 的不可变 serial 对应自带 NFC 页和电子纸；实体 bag 单独登记绑定。legacy-nfc 一页 16 字节，页有序号与已读回字节，显示为另一件事。nfc pages 记录的是 UTF-8 表达的段号、版次和目的地区代码的字节序列，零字节填充。开启 BLE 的型号传分片时携带 boot、revision、offset、总字节及片摘要。bleReportedVisual 为设备感到的实际显示摘要，有现场扫码可独立证实。断开写入只以收到最后一页的内容为真，不从写命令所有字段齐全推断纸面。
腿段授权样本可从 data/auth.json 取得。算法 HMAC-SHA256，sharedSandboxKey 是两端模拟共享的公知演练用密钥，不用于真实系统。每个 payload 用标准 Base64 包装精确的 UTF-8 JSON 字节。签名只说明是谁签了目标腿段，视觉/数字内容实际是否对得上仍待证。channels 的 throughput 为在同一个 60 秒时段允许通过的实物数量。带有 observedPlane 的扫描可用 digital/visual，联运站业务时钟另记录承运段有效期。
