# 配置文件

这个目录存放可以直接导入 Control Panel for Twitter 的设置文件。

## 怎么用

推荐用设置页的「Settings → Backup & restore → Import settings from text」，把文件内容整段粘贴进去，点 Import。

导入是**合并**语义：只有文件里出现的键会被覆盖，其余保持你当前的设置。改动前先在同一个面板里导出当前设置留档。

也可以用「Import settings」从文件导入，格式完全一样。

## 文件

### desktop-minimal.json

桌面端的精简配置，目标是两列布局加少干扰：

| 需求 | 对应设置 |
| --- | --- |
| 主页默认显示推荐流，而不是关注流 | `defaultToFollowing: false`、`defaultFollowingToRecent: false` |
| 隐藏左栏的通知、聊天、呼叫、Grok、Premium | `hideNotifications: "hide"`、`hideChatNav`、`hideCalls`、`hideGrok`、`hidePremiumUpsells` |
| 隐藏左栏的「关注」项 | `customCss` 里隐藏 `header nav a[href="/following"]`，上游没有对应开关 |
| 「更多」里隐藏创作者工作室、商业、广告 | `hideCreatorStudioNav`、`hideBusinessNav`、`hideAdsNav` |
| 隐藏发帖按钮 | `hideComposeTweet` |
| 三列改两列，右栏连搜索框一起不要 | `fullWidthContent` |
| 屏蔽时跳过确认对话框 | `fastBlock` |
| 取关时跳过确认对话框 | `fastUnfollow` |
| 读推文时也是宽屏 | `fullWidthContent`，上游原本只对时间线页生效，我们在代码里把推文详情页也纳入了 |
| 隐藏「发布你的回复」 | `hideTweetReplyBox`，上游没有对应开关，我们新增的 |
| 禁止视频自动播放 | `preventVideoAutoplay`，上游同名的设置其实是「循环播放」且只作用于移动端媒体页，这里是新实现 |
| 视频默认禁音 | `muteVideos` |
| 视频默认 2 倍速 | `videoPlaybackRate`，可选 `1`、`1.5`、`2`、`3` |

广告帖（Promoted / Paid partnership）的过滤是上游默认行为，脚本会给这类推文加上 `HiddenAd` 类并无条件隐藏，所以配置里没有对应项。
