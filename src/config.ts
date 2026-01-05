import type {
    ExpressiveCodeConfig,
	GitHubEditConfig,
	ImageFallbackConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
	UmamiConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "DuncanY的基地",
	subtitle: "技术分享与实践",
	description:
		"研究最新最前沿的AI技术，嵌入式开发技术，Linux系统及其应用开发技术，OPENCV图像处理等其他一切有趣的技术。拥抱AI，拥抱科技，拥抱未来",

	keywords: [],
	lang: "zh_CN", // 'en', 'zh_CN', 'zh_TW', 'ja', 'ko', 'es', 'th'
	themeColor: {
		hue: 361, // 主题颜色的默认色相，范围 0 到 360。例如：红色: 0, 青绿色: 200, 青色: 250, 粉色: 345
		fixed: false, // 对访客隐藏主题颜色选择器
		forceDarkMode: false, // 强制深色模式并隐藏主题切换器
	},
	banner: {
		enable: false,
		src: "/xinghui.avif", // 相对于 /src 目录。如果以 '/' 开头则相对于 /public 目录

		position: "center", // 等同于 object-position，仅支持 'top', 'center', 'bottom'。默认为 'center'
		credit: {
			enable: true, // 显示横幅图片的版权信息
			text: "Pixiv @chokei", // 要显示的版权文字

			url: "https://www.pixiv.net/artworks/122782209", // (可选) 原作品或作者页面的链接
		},
	},
	background: {
		enable: true, // 启用背景图片
		src: "/paperwall_3.jpg", // 背景图片 URL（支持 HTTPS）
		position: "center", // 背景位置：'top', 'center', 'bottom'
		size: "cover", // 背景大小：'cover', 'contain', 'auto'
		repeat: "no-repeat", // 背景重复：'no-repeat', 'repeat', 'repeat-x', 'repeat-y'
		attachment: "fixed", // 背景附着：'fixed', 'scroll', 'local'
		opacity: 0.5, // 背景透明度 (0-1)
	},
	toc: {
		enable: true, // 在文章右侧显示目录
		depth: 2, // 目录中显示的最大标题深度，范围 1 到 3
	},
	favicon: [
		// 留空此数组以使用默认图标
		{
			src: "https://q2.qlogo.cn/headimg_dl?dst_uin=1635086416&spec=0", // 网站图标路径，相对于 /public 目录
			//   theme: 'light',              // (可选) 'light' 或 'dark'，仅当你有不同的浅色/深色模式图标时设置
			//   sizes: '32x32',              // (可选) 图标尺寸，仅当你有不同尺寸的图标时设置
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		{
			name: "统计",
			url: "https://api.nuiziyyds.com/share/8LG7Wn20Jc28yDA3",
			external: true,
		},
		{
			name: "探针",
			url: "https://status.nuiziyyds.com/",
			external: true,
		},
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "https://q2.qlogo.cn/headimg_dl?dst_uin=1635086416&spec=0", // 相对于 /src 目录。如果以 '/' 开头则相对于 /public 目录
	name: "晚夏三更",
	bio: "加载中...",
	links: [
		{
			name: "Email",
			icon: "fa6-solid:envelope",
			url: "mailto:1635086416@qq.com",
		},
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com/DunCanYounG-1",
		},
		{
			name: "Steam",
			icon: "fa6-brands:steam",
			url: "https://steamcommunity.com/id/969298765/",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const imageFallbackConfig: ImageFallbackConfig = {
	enable: false,
	originalDomain: "https://eopfapi.acofork.com/pic?img=ua",
	fallbackDomain: "https://eopfapi.acofork.com/pic?img=ua",
};

export const umamiConfig: UmamiConfig = {
	enable: true,
	baseUrl: "https://api.nuiziyyds.com",
	shareId: "8LG7Wn20Jc28yDA3",
	timezone: "Asia/Shanghai",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};

export const gitHubEditConfig: GitHubEditConfig = {
	enable: true,
	baseUrl: "https://github.com/DunCanYounG-1/my-blog/blob/master/src/content/posts",
};

// todoConfig 已从此处移除