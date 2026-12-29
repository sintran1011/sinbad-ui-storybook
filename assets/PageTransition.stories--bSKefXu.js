import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{Y as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p;e((()=>{i(),a(),l=t(n(),1),u=c(),d={title:`Effects/PageTransition`,component:r,tags:[`autodocs`]},f={args:{},render:function(e,t){let{PageTransition:n,Button:r}=t.globals.profile===`coffee`?s:o,[i,a]=(0,l.useState)(0);return(0,u.jsxs)(`div`,{className:`space-y-4`,children:[(0,u.jsx)(r,{onClick:()=>a(i+1),children:`Replay transition`}),(0,u.jsx)(n,{...e,children:(0,u.jsx)(`div`,{className:`rounded-xl border border-border bg-card p-6`,children:`Content panel`})},i)]})}},p=[`Default`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}))();export{f as Default,p as __namedExportsOrder,d as default};