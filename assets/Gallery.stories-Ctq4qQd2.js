import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{V as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({CustomCards:()=>f,Images:()=>d,__namedExportsOrder:()=>p,default:()=>u}),l,u,d,f,p,m=e((()=>{r(),i(),l=s(),u={title:`Gallery/Gallery`,component:n,args:{defaultIndex:2,expandRatio:.52,trigger:`hover`},tags:[`autodocs`]},d={render:(e,t)=>{let{Gallery:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e})}},f={args:{trigger:`click`,defaultIndex:0,tilt:0,accentColor:`#3b82f6`},render:(e,t)=>{let{Gallery:n,Button:r}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e,items:[`Savings`,`Trading`,`Free`].map((e,t)=>({id:e,label:e,collapsedContent:(0,l.jsx)(`div`,{className:`p-4 font-semibold`,children:e}),content:(0,l.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-between gap-6 p-6`,children:[(0,l.jsx)(`div`,{className:`grid size-32 place-items-center rounded-full border-8 border-blue-500`,children:(0,l.jsxs)(`span`,{className:`text-xl font-bold`,children:[(t+1)*100,` USDT`]})}),(0,l.jsx)(`h3`,{className:`text-lg font-semibold`,children:e}),(0,l.jsx)(r,{children:`View details`})]})}))})}},p=[`Images`,`CustomCards`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args, context) => {
    const { Gallery } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Gallery {...args} />
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}}}));m();export{f as CustomCards,d as Images,p as __namedExportsOrder,u as default,m as n,c as t};