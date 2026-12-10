// Without VitePress's bundled Inter: the theme sets its own font stacks
// (Noto Sans TC / Noto Serif TC, as in the app), so Inter would be a
// preload no text uses.
import DefaultTheme from 'vitepress/theme-without-fonts'
import './custom.css'

export default DefaultTheme
