import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{Y as i,a,n as o,o as s,t as c}from"./coffee-B5WoxL2u.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,__namedExportsOrder:()=>h,default:()=>p}),d,f,p,m,h,g=e((()=>{a(),o(),d=t(r(),1),f=l(),p={title:`Effects/PageTransition`,component:i,tags:[`autodocs`]},m={args:{},render:function(e,t){let{PageTransition:n,Button:r}=t.globals.profile===`coffee`?c:s,[i,a]=(0,d.useState)(0);return(0,f.jsxs)(`div`,{className:`space-y-4`,children:[(0,f.jsx)(r,{onClick:()=>a(i+1),children:`Replay transition`}),(0,f.jsx)(n,{...e,children:(0,f.jsx)(`div`,{className:`rounded-xl border border-border bg-card p-6`,children:`Content panel`})},i)]})}},h=[`Default`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {},
  render: function Demo(args, context) {
    const { PageTransition, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [key, setKey] = useState(0)
    return (
      <div className="space-y-4">
        <Button onClick={() => setKey(key + 1)}>Replay transition</Button>
        <PageTransition key={key} {...args}>
          <div className="rounded-xl border border-border bg-card p-6">Content panel</div>
        </PageTransition>
      </div>
    )
  },
}`,...m.parameters?.docs?.source}}}}));g();export{m as Default,h as __namedExportsOrder,p as default,g as n,u as t};