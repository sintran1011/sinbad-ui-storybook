import{n as e}from"./chunk-zsgVPwQN.js";import{Gt as t,Jt as n,M as r,Qt as i,a,n as o,o as s,t as c}from"./coffee-DTne4SGB.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u,d,f,p,m;e((()=>{t(),a(),o(),u=l(),d=`data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201200%20800%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22bg%22%20x2%3D%221%22%20y2%3D%221%22%3E%3Cstop%20stop-color%3D%22%230b3b72%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23301a48%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect%20width%3D%221200%22%20height%3D%22800%22%20fill%3D%22url(%23bg)%22%2F%3E%3C%2Fsvg%3E`,f={title:`Layout/LoginLayout`,component:r,tags:[`autodocs`],args:{backgroundMobile:d,children:null},parameters:{layout:`fullscreen`}},p={render:function(e,t){let{LoginLayout:r,LoginCard:a}=t.globals.profile===`coffee`?c:s,o=t.globals.profile===`coffee`;return(0,u.jsx)(r,{...e,children:(0,u.jsx)(a,{brand:o?`Quoc Hien Coffee`:`Trading Analyze`,description:`Sign in to your workspace`,note:`Contact your administrator for access`,icon:o?(0,u.jsx)(i,{}):(0,u.jsx)(n,{}),isLoggingIn:!1,onLogin:()=>void 0})})}},m=[`Default`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}}}))();export{p as Default,m as __namedExportsOrder,f as default};