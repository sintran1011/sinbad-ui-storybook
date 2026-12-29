import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,n as i,o as a,t as o,v as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m,h,g,_,v;e((()=>{r(),i(),l=t(n(),1),u=c(),d={title:`Select/BaseSelect`,component:s,tags:[`autodocs`]},f={args:{options:[{label:`Active`,value:`active`},{label:`Paused`,value:`paused`},{label:`Archived`,value:`archived`}],placeholder:`Select status`,className:`max-w-xs`,clearable:!0},render:function(e,t){let{BaseSelect:n}=t.globals.profile===`coffee`?o:a,[r,i]=(0,l.useState)(e.value??null);return(0,u.jsx)(n,{...e,value:r,onChange:i})}},p={...f,args:{...f.args,multiple:!0}},m={...f,args:{...f.args,value:`active`}},h={...f,args:{...f.args,multiple:!0,value:[`active`,`paused`]}},g={...f,args:{...f.args,disabled:!0,value:`paused`}},_={...f,args:{...f.args,options:[{label:`Active`,value:`active`},{label:`Paused`,value:`paused`,disabled:!0},{label:`Archived`,value:`archived`}]}},v=[`Default`,`Multiple`,`Selected`,`SelectedMultiple`,`Disabled`,`DisabledOption`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Paused', value: 'paused' },
      { label: 'Archived', value: 'archived' },
    ],
    placeholder: 'Select status',
    className: 'max-w-xs',
    clearable: true,
  },
  render: function Demo(args, context) {
    const { BaseSelect } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [value, setValue] = useState<string | string[] | null>(args.value ?? null)
    return <BaseSelect {...args} value={value} onChange={setValue} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, multiple: true } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, value: 'active' } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, multiple: true, value: ['active', 'paused'] },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, disabled: true, value: 'paused' },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Paused', value: 'paused', disabled: true },
      { label: 'Archived', value: 'archived' },
    ],
  },
}`,..._.parameters?.docs?.source}}}}))();export{f as Default,g as Disabled,_ as DisabledOption,p as Multiple,m as Selected,h as SelectedMultiple,v as __namedExportsOrder,d as default};