// 首页内容集中在这里。文章直接编辑 src/content/blog/*.md。
export const profile = {
  name: 'Xiaohan',
  site: 'Xiaohan Blog',
  avatar: '/snow.svg',
  tagline: '写代码，也写下代码之外的小事。',
  github: 'https://github.com/qingshuixiaohang',
  about: '这里收集一些关于开发、设计和日常观察的文字。长一点的想法放进文章，三两句能说清的小发现，就留在笔记里。',
  projects: [
    { name: 'clip-agent', description: '视频切片与智能剪辑工具调研', href: 'https://github.com/qingshuixiaohang/clip-agent', icon: 'clip' },
    { name: 'kuros', description: '仿库街区的社区应用项目', href: 'https://github.com/qingshuixiaohang/kuros', icon: 'tiles' }
  ],
  notes: [
    { date: '12.19', title: '用手机检查行长', body: '把字号调大一档，再读一遍最长的标题。如果最后一行只剩一个标点，先试着删掉一个形容词。' },
    { date: '12.14', title: '给文件名留一点线索', body: '一份叫「最终版」的文件，很难让人想起它改了什么。把日期和最重要的修改写进名字，过几周也能一眼找回来。' },
    { date: '12.03', title: '录一段没有对白的声音', body: '拍完画面，先别急着收起设备。再录十秒房间里的环境声，剪掉一句话时，就有了自然的过渡。' }
  ]
}
