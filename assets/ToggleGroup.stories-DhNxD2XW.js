import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,l as a,n as o,o as s,t as c}from"./coffee-BMbkrrZY.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,Disabled:()=>h,__namedExportsOrder:()=>g,default:()=>p}),d,f,p,m,h,g,_=e((()=>{i(),o(),d=t(r(),1),f=l(),p={title:`Toggle/ToggleGroup`,component:a,tags:[`autodocs`],args:{value:`week`,onValueChange:()=>void 0}},m={args:{options:[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`}]},render:function(e,t){let{ToggleGroup:n}=t.globals.profile===`coffee`?c:s,[r,i]=(0,d.useState)(`week`);return(0,f.jsx)(n,{...e,value:r,onValueChange:i})}},h={...m,args:{...m.args,disabled:!0}},g=[`Default`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { label: 'Day', value: 'day' },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month' },
    ],
  },
  render: function Demo(args, context) {
    const { ToggleGroup } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [value, setValue] = useState('week')
    return <ToggleGroup {...args} value={value} onValueChange={setValue} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...h.parameters?.docs?.source}}}}));_();export{m as Default,h as Disabled,g as __namedExportsOrder,p as default,_ as n,u as t};