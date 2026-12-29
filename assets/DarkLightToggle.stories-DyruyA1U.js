import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,n as i,o as a,s as o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m;e((()=>{r(),i(),l=t(n(),1),u=c(),d={title:`Toggle/DarkLightToggle`,component:o,tags:[`autodocs`]},f={args:{disabled:!1},render:function(e,t){let{DarkLightToggle:n}=t.globals.profile===`coffee`?s:a,r=t.globals.theme===`light`?`light`:`dark`,[i,o]=(0,l.useState)();return(0,l.useLayoutEffect)(()=>{document.documentElement.classList.toggle(`dark`,r===`dark`);try{localStorage.setItem(`theme`,r)}catch{}o(r)},[r]),i===r?(0,u.jsx)(n,{...e}):(0,u.jsx)(`span`,{"aria-hidden":`true`})}},p={...f,args:{...f.args,disabled:!0}},m=[`Default`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as Disabled,m as __namedExportsOrder,d as default};