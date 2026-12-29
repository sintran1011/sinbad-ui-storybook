import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,l as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m;e((()=>{r(),a(),l=t(n(),1),u=c(),d={title:`Toggle/ToggleGroup`,component:i,tags:[`autodocs`],args:{value:`week`,onValueChange:()=>void 0}},f={args:{options:[{label:`Day`,value:`day`},{label:`Week`,value:`week`},{label:`Month`,value:`month`}]},render:function(e,t){let{ToggleGroup:n}=t.globals.profile===`coffee`?s:o,[r,i]=(0,l.useState)(`week`);return(0,u.jsx)(n,{...e,value:r,onValueChange:i})}},p={...f,args:{...f.args,disabled:!0}},m=[`Default`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as Disabled,m as __namedExportsOrder,d as default};