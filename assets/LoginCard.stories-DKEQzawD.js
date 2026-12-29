import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{Gt as r,Qt as i,a,n as o,o as s,t as c,wt as l}from"./coffee-DTne4SGB.js";import{t as u}from"./jsx-runtime-CM0gwDA6.js";var d,f,p,m,h;e((()=>{a(),o(),r(),d=t(n(),1),f=u(),p={title:`Card/LoginCard`,component:l,tags:[`autodocs`],args:{isLoggingIn:!1,icon:null,onLogin:()=>void 0}},m={args:{brand:`Demo`,description:`Welcome to your dashboard`,note:`Sign in to continue`},render:function(e,t){let{LoginCard:n}=t.globals.profile===`coffee`?c:s,[r,a]=(0,d.useState)(!1);return(0,f.jsx)(`div`,{className:`flex min-h-[440px] items-center justify-center rounded-2xl bg-gradient-to-br from-amber-900 to-slate-950 p-5`,children:(0,f.jsx)(n,{...e,icon:(0,f.jsx)(i,{}),onLogin:()=>a(!0),isLoggingIn:r})})}},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { brand: 'Demo', description: 'Welcome to your dashboard', note: 'Sign in to continue' },
  render: function Demo(args, context) {
    const { LoginCard } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [loading, setLoggingIn] = useState(false)
    return (
      <div className="flex min-h-[440px] items-center justify-center rounded-2xl bg-gradient-to-br from-amber-900 to-slate-950 p-5">
        <LoginCard
          {...args}
          icon={<CoffeeIcon />}
          onLogin={() => setLoggingIn(true)}
          isLoggingIn={loading}
        />
      </div>
    )
  },
}`,...m.parameters?.docs?.source}}}}))();export{m as Default,h as __namedExportsOrder,p as default};