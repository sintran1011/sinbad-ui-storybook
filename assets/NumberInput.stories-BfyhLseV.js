import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{L as i,a,n as o,o as s,t as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,Disabled:()=>h,ReadOnly:()=>g,__namedExportsOrder:()=>_,default:()=>p}),d,f,p,m,h,g,_,v=e((()=>{a(),o(),d=t(r(),1),f=l(),p={title:`Input/NumberInput`,component:i,tags:[`autodocs`]},m={args:{placeholder:`Enter amount`,"aria-label":`Amount`},render:function(e,t){let{NumberInput:n}=t.globals.profile===`coffee`?c:s,[r,i]=(0,d.useState)(25e5);return(0,f.jsx)(n,{...e,value:r,onValueChange:i,className:`w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2`})}},h={...m,args:{...m.args,disabled:!0}},g={...m,args:{...m.args,readOnly:!0}},_=[`Default`,`Disabled`,`ReadOnly`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { placeholder: 'Enter amount', 'aria-label': 'Amount' },
  render: function Demo(args, context) {
    const { NumberInput } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [value, setValue] = useState<number | null>(2500000)
    return (
      <NumberInput
        {...args}
        value={value}
        onValueChange={setValue}
        className="w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2"
      />
    )
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, readOnly: true } }`,...g.parameters?.docs?.source}}}}));v();export{m as Default,h as Disabled,g as ReadOnly,_ as __namedExportsOrder,p as default,v as n,u as t};