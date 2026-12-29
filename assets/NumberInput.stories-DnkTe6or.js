import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{L as r,a as i,n as a,o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m,h;e((()=>{i(),a(),l=t(n(),1),u=c(),d={title:`Input/NumberInput`,component:r,tags:[`autodocs`]},f={args:{placeholder:`Enter amount`,"aria-label":`Amount`},render:function(e,t){let{NumberInput:n}=t.globals.profile===`coffee`?s:o,[r,i]=(0,l.useState)(25e5);return(0,u.jsx)(n,{...e,value:r,onValueChange:i,className:`w-full max-w-xs rounded-lg border border-input bg-background px-3 py-2`})}},p={...f,args:{...f.args,disabled:!0}},m={...f,args:{...f.args,readOnly:!0}},h=[`Default`,`Disabled`,`ReadOnly`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, readOnly: true } }`,...m.parameters?.docs?.source}}}}))();export{f as Default,p as Disabled,m as ReadOnly,h as __namedExportsOrder,d as default};