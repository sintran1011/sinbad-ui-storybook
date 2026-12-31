import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,n as a,o,s,t as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,Disabled:()=>h,__namedExportsOrder:()=>g,default:()=>p}),d,f,p,m,h,g,_=e((()=>{i(),a(),d=t(r(),1),f=l(),p={title:`Toggle/DarkLightToggle`,component:s,tags:[`autodocs`]},m={args:{disabled:!1},render:function(e,t){let{DarkLightToggle:n}=t.globals.profile===`coffee`?c:o,r=t.globals.theme===`light`?`light`:`dark`,[i,a]=(0,d.useState)();return(0,d.useLayoutEffect)(()=>{document.documentElement.classList.toggle(`dark`,r===`dark`);try{localStorage.setItem(`theme`,r)}catch{}a(r)},[r]),i===r?(0,f.jsx)(n,{...e}):(0,f.jsx)(`span`,{"aria-hidden":`true`})}},h={...m,args:{...m.args,disabled:!0}},g=[`Default`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { disabled: false },
  render: function Demo(args, context) {
    const { DarkLightToggle } = context.globals.profile === 'coffee' ? Coffee : Trading

    const theme = context.globals.theme === 'light' ? 'light' : 'dark'
    const [initializedTheme, setInitializedTheme] = useState<string>()

    useLayoutEffect(() => {
      document.documentElement.classList.toggle('dark', theme === 'dark')
      try {
        localStorage.setItem('theme', theme)
      } catch {
        // The preview theme still applies without stored preferences.
      }
      setInitializedTheme(theme)
    }, [theme])

    return initializedTheme === theme ? <DarkLightToggle {...args} /> : <span aria-hidden="true" />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...h.parameters?.docs?.source}}}}));_();export{m as Default,h as Disabled,g as __namedExportsOrder,p as default,_ as n,u as t};