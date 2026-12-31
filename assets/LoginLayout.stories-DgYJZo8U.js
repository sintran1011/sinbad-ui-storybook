import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Gt as n,Jt as r,M as i,a,en as o,n as s,o as c,t as l}from"./coffee-OzGVkF_d.js";import{t as u}from"./jsx-runtime-CM0gwDA6.js";var d=t({Default:()=>h,__namedExportsOrder:()=>g,default:()=>m}),f,p,m,h,g,_=e((()=>{n(),a(),s(),f=u(),p=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%230b3b72%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23301a48%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23bg)%22%2F%3E%3C%2Fsvg%3E`,m={title:`Layout/LoginLayout`,component:i,tags:[`autodocs`],args:{backgroundMobile:p,children:null},parameters:{layout:`fullscreen`}},h={render:function(e,t){let{LoginLayout:n,LoginCard:i}=t.globals.profile===`coffee`?l:c,a=t.globals.profile===`coffee`;return(0,f.jsx)(n,{...e,children:(0,f.jsx)(i,{brand:a?`Quoc Hien Coffee`:`Trading Analyze`,description:`Sign in to your workspace`,note:`Contact your administrator for access`,icon:a?(0,f.jsx)(o,{}):(0,f.jsx)(r,{}),isLoggingIn:!1,onLogin:()=>void 0})})}},g=[`Default`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { LoginLayout, LoginCard } = context.globals.profile === 'coffee' ? Coffee : Trading
    const isCoffee = context.globals.profile === 'coffee'

    return (
      <LoginLayout {...args}>
        <LoginCard
          brand={isCoffee ? 'Quoc Hien Coffee' : 'Trading Analyze'}
          description="Sign in to your workspace"
          note="Contact your administrator for access"
          icon={isCoffee ? <CoffeeIcon /> : <Sparkles />}
          isLoggingIn={false}
          onLogin={() => undefined}
        />
      </LoginLayout>
    )
  },
}`,...h.parameters?.docs?.source}}}}));_();export{h as Default,g as __namedExportsOrder,m as default,_ as n,d as t};