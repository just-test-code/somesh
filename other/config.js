// 根据 config.yaml 生成；用于支持 main(config) 的 Clash 配置覆写。
// 保留订阅节点及其他设置，替换策略组、规则提供者和规则。
function main(config) {
  const overrides = {
    "proxy-groups": [
      {
        "name": "🚀 节点选择",
        "type": "select",
        "proxies": [
          "♻️ 自动选择",
          "✨ 非大陆节点",
          "🔯 故障转移",
          "🔮 负载均衡",
          "🚀 手动切换",
          "🇭🇰 香港",
          "🇹🇼 台湾",
          "🇸🇬 狮城",
          "🇯🇵 日本",
          "🇺🇲 美国",
          "🇰🇷 韩国",
          "🇨🇦 加拿大",
          "🇮🇳 印度",
          "🇩🇪 德国",
          "🇫🇷 法国",
          "🇦🇺 澳大利亚",
          "🇬🇧 英国",
          "DIRECT"
        ]
      },
      {
        "name": "🚀 手动切换",
        "type": "select",
        "include-all": true
      },
      {
        "name": "♻️ 自动选择",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50,
        "include-all": true
      },
      {
        "name": "🔯 故障转移",
        "type": "fallback",
        "url": "http://cp.cloudflare.com/generate_204",
        "interval": 300,
        "tolerance": 50,
        "include-all": true
      },
      {
        "name": "🔮 负载均衡",
        "type": "load-balance",
        "strategy": "consistent-hashing",
        "url": "http://cp.cloudflare.com/generate_204",
        "interval": 300,
        "tolerance": 50,
        "include-all": true
      },
      {
        "name": "✨ 非大陆节点",
        "type": "url-test",
        "url": "http://cp.cloudflare.com/generate_204",
        "interval": 300,
        "tolerance": 50,
        "include-all": true,
        "exclude-filter": "(?i)中|香|CN|cn|HK|hk|俄|ru|RU",
        "proxies": [
          "🇹🇼 台湾",
          "🇸🇬 狮城",
          "🇯🇵 日本",
          "🇺🇲 美国",
          "🇰🇷 韩国",
          "🇨🇦 加拿大",
          "🇮🇳 印度",
          "🇩🇪 德国",
          "🇫🇷 法国",
          "🇦🇺 澳大利亚",
          "🇬🇧 英国"
        ]
      },
      {
        "name": "💬 OpenAi",
        "type": "select",
        "proxies": [
          "✨ 非大陆节点",
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT",
          "🇭🇰 香港",
          "🇹🇼 台湾",
          "🇸🇬 狮城",
          "🇯🇵 日本",
          "🇺🇲 美国",
          "🇰🇷 韩国",
          "🇨🇦 加拿大",
          "🇮🇳 印度",
          "🇩🇪 德国",
          "🇫🇷 法国",
          "🇦🇺 澳大利亚",
          "🇬🇧 英国"
        ]
      },
      {
        "name": "😊 编程依赖",
        "type": "select",
        "proxies": [
          "✨ 非大陆节点",
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT",
          "🇭🇰 香港",
          "🇹🇼 台湾",
          "🇸🇬 狮城",
          "🇯🇵 日本",
          "🇺🇲 美国",
          "🇰🇷 韩国",
          "🇨🇦 加拿大",
          "🇮🇳 印度",
          "🇩🇪 德国",
          "🇫🇷 法国",
          "🇦🇺 澳大利亚",
          "🇬🇧 英国"
        ]
      },
      {
        "name": "📲 电报消息",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "📹 油管视频",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🎥 奈飞视频",
        "type": "select",
        "proxies": [
          "🎥 奈飞节点",
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🌍 国外媒体",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🌏 国内媒体",
        "type": "select",
        "proxies": [
          "DIRECT",
          "🚀 节点选择",
          "🚀 手动切换"
        ]
      },
      {
        "name": "📢 谷歌FCM",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "Ⓜ️ 微软云盘",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "Ⓜ️ 微软服务",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🍎 苹果服务",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🎮 游戏平台",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🎶 网易音乐",
        "type": "select",
        "proxies": [
          "DIRECT",
          "🚀 节点选择",
          "🚀 手动切换"
        ]
      },
      {
        "name": "🎯 全球直连",
        "type": "select",
        "proxies": [
          "DIRECT",
          "🚀 节点选择",
          "🚀 手动切换"
        ]
      },
      {
        "name": "🛑 广告拦截",
        "type": "select",
        "proxies": [
          "REJECT",
          "DIRECT"
        ]
      },
      {
        "name": "🍃 应用净化",
        "type": "select",
        "proxies": [
          "REJECT",
          "DIRECT"
        ]
      },
      {
        "name": "🐟 漏网之鱼",
        "type": "select",
        "proxies": [
          "🚀 节点选择",
          "🚀 手动切换",
          "DIRECT"
        ]
      },
      {
        "name": "🎥 奈飞节点",
        "include-all": true,
        "filter": "(?i)NF|奈飞|解锁|Netflix|NETFLIX|Media",
        "type": "select"
      },
      {
        "name": "🇭🇰 香港",
        "include-all": true,
        "filter": "(?i)港|HK|hk|Hong Kong|HongKong|hongkong",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇯🇵 日本",
        "include-all": true,
        "filter": "(?i)日本|川日|东京|大阪|泉日|埼玉|沪日|深日|JP|Japan",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇺🇲 美国",
        "include-all": true,
        "filter": "(?i)美|波特兰|达拉斯|俄勒冈|凤凰城|费利蒙|硅谷|拉斯维加斯|洛杉矶|圣何塞|圣克拉拉|西雅图|芝加哥|US|United States",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇹🇼 台湾",
        "include-all": true,
        "filter": "(?i)台湾|台北|台中|新北|彰化|Taiwan",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇸🇬 狮城",
        "include-all": true,
        "filter": "(?i)新加坡|坡|狮城|SG|Singapore",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇰🇷 韩国",
        "include-all": true,
        "filter": "(?i)KR|Korea|KOR|首尔|韩|韓",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇨🇦 加拿大",
        "include-all": true,
        "filter": "(?i)加拿大|Canada|CA",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇮🇳 印度",
        "include-all": true,
        "filter": "(?i)印度|India",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇩🇪 德国",
        "include-all": true,
        "filter": "(?i)德国|Germany|Frankfurt",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇫🇷 法国",
        "include-all": true,
        "filter": "(?i)法国|France",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇦🇺 澳大利亚",
        "include-all": true,
        "filter": "(?i)澳大利亚|澳洲|Australia",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      },
      {
        "name": "🇬🇧 英国",
        "include-all": true,
        "filter": "(?i)英国|UK|United Kingdom|Britain",
        "type": "url-test",
        "interval": 300,
        "tolerance": 50
      }
    ],
    "rule-providers": {
      "directRule": {
        "url": "https://testingcf.jsdelivr.net/gh/just-test-code/somesh@master/other/direct.list",
        "path": "./ruleset/direct.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "ai": {
        "url": "https://testingcf.jsdelivr.net/gh/just-test-code/somesh@master/other/ai.list",
        "path": "./ruleset/ai.yaml",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Github": {
        "url": "https://raw.githubusercontent.com/ACL4SSR/ACL4SSR/master/Clash/Ruleset/Github.list",
        "path": "./ruleset/Github.yaml",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "LocalAreaNetwork": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/LocalAreaNetwork.list",
        "path": "./ruleset/LocalAreaNetwork.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "UnBan": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/UnBan.list",
        "path": "./ruleset/UnBan.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "BanAD": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/BanAD.list",
        "path": "./ruleset/BanAD.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "BanProgramAD": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/BanProgramAD.list",
        "path": "./ruleset/BanProgramAD.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "GoogleFCM": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/GoogleFCM.list",
        "path": "./ruleset/GoogleFCM.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "GoogleCN": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/GoogleCN.list",
        "path": "./ruleset/GoogleCN.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "SteamCN": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/SteamCN.list",
        "path": "./ruleset/SteamCN.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Bing": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Bing.list",
        "path": "./ruleset/Bing.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "OneDrive": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/OneDrive.list",
        "path": "./ruleset/OneDrive.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Microsoft": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Microsoft.list",
        "path": "./ruleset/Microsoft.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Apple": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Apple.list",
        "path": "./ruleset/Apple.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Telegram": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Telegram.list",
        "path": "./ruleset/Telegram.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "OpenAi": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/OpenAi.list",
        "path": "./ruleset/OpenAi.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "NetEaseMusic": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/NetEaseMusic.list",
        "path": "./ruleset/NetEaseMusic.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Epic": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Epic.list",
        "path": "./ruleset/Epic.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Origin": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Origin.list",
        "path": "./ruleset/Origin.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Sony": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Sony.list",
        "path": "./ruleset/Sony.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Steam": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Steam.list",
        "path": "./ruleset/Steam.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Nintendo": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Nintendo.list",
        "path": "./ruleset/Nintendo.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "YouTube": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/YouTube.list",
        "path": "./ruleset/YouTube.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Netflix": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Netflix.list",
        "path": "./ruleset/Netflix.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Bahamut": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Bahamut.list",
        "path": "./ruleset/Bahamut.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "BilibiliHMT": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/BilibiliHMT.list",
        "path": "./ruleset/BilibiliHMT.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Bilibili": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Ruleset/Bilibili.list",
        "path": "./ruleset/Bilibili.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "ChinaMedia": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaMedia.list",
        "path": "./ruleset/ChinaMedia.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "ProxyMedia": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyMedia.list",
        "path": "./ruleset/ProxyMedia.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "ProxyGFWlist": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ProxyGFWlist.list",
        "path": "./ruleset/ProxyGFWlist.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "ChinaDomain": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaDomain.list",
        "path": "./ruleset/ChinaDomain.list",
        "behavior": "domain",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "ChinaCompanyIp": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/ChinaCompanyIp.list",
        "path": "./ruleset/ChinaCompanyIp.list",
        "behavior": "ipcidr",
        "interval": 86400,
        "format": "text",
        "type": "http"
      },
      "Download": {
        "url": "https://testingcf.jsdelivr.net/gh/ACL4SSR/ACL4SSR@master/Clash/Download.list",
        "path": "./ruleset/Download.list",
        "behavior": "classical",
        "interval": 86400,
        "format": "text",
        "type": "http"
      }
    },
    "rules": [
      "RULE-SET,directRule,🎯 全球直连",
      "RULE-SET,ai,💬 OpenAi",
      "RULE-SET,Github,😊 编程依赖",
      "RULE-SET,LocalAreaNetwork,🎯 全球直连",
      "RULE-SET,UnBan,🎯 全球直连",
      "RULE-SET,BanAD,🛑 广告拦截",
      "RULE-SET,BanProgramAD,🍃 应用净化",
      "RULE-SET,GoogleFCM,📢 谷歌FCM",
      "RULE-SET,GoogleCN,🎯 全球直连",
      "RULE-SET,SteamCN,🎯 全球直连",
      "RULE-SET,OneDrive,Ⓜ️ 微软云盘",
      "RULE-SET,Microsoft,Ⓜ️ 微软服务",
      "RULE-SET,Apple,🍎 苹果服务",
      "RULE-SET,Telegram,📲 电报消息",
      "RULE-SET,NetEaseMusic,🎶 网易音乐",
      "RULE-SET,Epic,🎮 游戏平台",
      "RULE-SET,Origin,🎮 游戏平台",
      "RULE-SET,Sony,🎮 游戏平台",
      "RULE-SET,Steam,🎮 游戏平台",
      "RULE-SET,Nintendo,🎮 游戏平台",
      "RULE-SET,YouTube,📹 油管视频",
      "RULE-SET,Netflix,🎥 奈飞视频",
      "RULE-SET,ChinaMedia,🌏 国内媒体",
      "RULE-SET,ProxyMedia,🌍 国外媒体",
      "RULE-SET,ProxyGFWlist,🚀 节点选择",
      "RULE-SET,ChinaDomain,🎯 全球直连",
      "RULE-SET,ChinaCompanyIp,🎯 全球直连",
      "RULE-SET,Download,🎯 全球直连",
      "GEOIP,CN,🎯 全球直连",
      "MATCH,🐟 漏网之鱼"
    ]
  };
  return Object.assign(config, overrides);
}
