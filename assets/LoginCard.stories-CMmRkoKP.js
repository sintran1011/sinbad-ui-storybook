import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{Gt as i,Zt as a,a as o,n as s,o as c,t as l,wt as u}from"./coffee-B5WoxL2u.js";import{t as d}from"./jsx-runtime-CM0gwDA6.js";var f=n({Default:()=>g,__namedExportsOrder:()=>_,default:()=>h}),p,m,h,g,_,v=e((()=>{o(),s(),i(),p=t(r(),1),m=d(),h={title:`Card/LoginCard`,component:u,tags:[`autodocs`],args:{isLoggingIn:!1,icon:null,onLogin:()=>void 0}},g={args:{brand:`Demo`,description:`Welcome to your dashboard`,note:`Sign in to continue`},render:function(e,t){let{LoginCard:n}=t.globals.profile===`coffee`?l:c,[r,i]=(0,p.useState)(!1);return(0,m.jsx)(`div`,{className:`flex min-h-[440px] items-center justify-center rounded-2xl bg-gradient-to-br from-amber-900 to-slate-950 p-5`,children:(0,m.jsx)(n,{...e,icon:(0,m.jsx)(a,{}),onLogin:()=>i(!0),isLoggingIn:r})})}},_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}}}));v();export{g as Default,_ as __namedExportsOrder,h as default,v as n,f as t};