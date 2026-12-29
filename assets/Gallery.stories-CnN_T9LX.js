import{n as e}from"./chunk-zsgVPwQN.js";import{V as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d;e((()=>{n(),r(),s=o(),c={title:`Gallery/Gallery`,component:t,args:{defaultIndex:2,expandRatio:.52,trigger:`hover`},tags:[`autodocs`]},l={render:(e,t)=>{let{Gallery:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={args:{trigger:`click`,defaultIndex:0,tilt:0,accentColor:`#3b82f6`},render:(e,t)=>{let{Gallery:n,Button:r}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e,items:[`Savings`,`Trading`,`Free`].map((e,t)=>({id:e,label:e,collapsedContent:(0,s.jsx)(`div`,{className:`p-4 font-semibold`,children:e}),content:(0,s.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-between gap-6 p-6`,children:[(0,s.jsx)(`div`,{className:`grid size-32 place-items-center rounded-full border-8 border-blue-500`,children:(0,s.jsxs)(`span`,{className:`text-xl font-bold`,children:[(t+1)*100,` USDT`]})}),(0,s.jsx)(`h3`,{className:`text-lg font-semibold`,children:e}),(0,s.jsx)(r,{children:`View details`})]})}))})}},d=[`Images`,`CustomCards`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: (args, context) => {
    const { Gallery } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Gallery {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { trigger: 'click', defaultIndex: 0, tilt: 0, accentColor: '#3b82f6' },
  render: (args, context) => {
    const { Gallery, Button } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <Gallery
        {...args}
        items={['Savings', 'Trading', 'Free'].map((label, index) => ({
          id: label,
          label,
          collapsedContent: <div className="p-4 font-semibold">{label}</div>,
          content: (
            <div className="flex h-full flex-col items-center justify-between gap-6 p-6">
              <div className="grid size-32 place-items-center rounded-full border-8 border-blue-500">
                <span className="text-xl font-bold">{(index + 1) * 100} USDT</span>
              </div>
              <h3 className="text-lg font-semibold">{label}</h3>
              <Button>View details</Button>
            </div>
          ),
        }))}
      />
    )
  },
}`,...u.parameters?.docs?.source}}}}))();export{u as CustomCards,l as Images,d as __namedExportsOrder,c as default};