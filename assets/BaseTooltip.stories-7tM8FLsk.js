import{n as e}from"./chunk-zsgVPwQN.js";import{D as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Overlay/BaseTooltip`,component:t,tags:[`autodocs`],args:{children:`Hover or focus`}},l={args:{content:`A helpful explanation`},render:function(e,t){let{BaseTooltip:n,Button:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{content:e.content,children:(0,s.jsx)(r,{variant:`outline`,children:`Hover or focus`})})}},u={args:{content:`Helpful information`},render:function(e,t){let{BaseTooltip:n,Button:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-6 p-10`,children:[`top`,`right`,`bottom`,`left`].map(e=>(0,s.jsx)(n,{side:e,content:e+` tooltip`,children:(0,s.jsx)(r,{variant:`outline`,children:e})},e))})}},d=[`Default`,`Positions`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { content: 'A helpful explanation' },
  render: function Demo(args, context) {
    const { BaseTooltip, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <BaseTooltip content={args.content}>
        <Button variant="outline">Hover or focus</Button>
      </BaseTooltip>
    )
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}}}))();export{l as Default,u as Positions,d as __namedExportsOrder,c as default};