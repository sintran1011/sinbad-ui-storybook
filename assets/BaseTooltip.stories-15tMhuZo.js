import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{D as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Default:()=>d,Positions:()=>f,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Overlay/BaseTooltip`,component:n,tags:[`autodocs`],args:{children:`Hover or focus`}},d={args:{content:`A helpful explanation`},render:function(e,t){let{BaseTooltip:n,Button:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{content:e.content,children:(0,l.jsx)(r,{variant:`outline`,children:`Hover or focus`})})}},f={args:{content:`Helpful information`},render:function(e,t){let{BaseTooltip:n,Button:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-6 p-10`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,l.jsx)(n,{side:e,content:e+` tooltip`,children:(0,l.jsx)(r,{variant:`outline`,children:e})},e))})}},p=[`Default`,`Positions`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { content: 'A helpful explanation' },
  render: function Demo(args, context) {
    const { BaseTooltip, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseTooltip content={args.content}>
        <Button variant="outline">Hover or focus</Button>
      </BaseTooltip>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { content: 'Helpful information' },
  render: function Demo(_, context) {
    const { BaseTooltip, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-6 p-10">
        {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
          <BaseTooltip key={side} side={side} content={side + ' tooltip'}>
            <Button variant="outline">{side}</Button>
          </BaseTooltip>
        ))}
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}}}));m();export{d as Default,f as Positions,p as __namedExportsOrder,u as default,m as n,c as t};