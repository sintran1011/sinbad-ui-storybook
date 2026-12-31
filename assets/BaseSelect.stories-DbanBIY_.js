import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,n as a,o,t as s,v as c}from"./coffee-OzGVkF_d.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,Disabled:()=>v,DisabledOption:()=>y,Multiple:()=>h,Selected:()=>g,SelectedMultiple:()=>_,__namedExportsOrder:()=>b,default:()=>p}),d,f,p,m,h,g,_,v,y,b,x=e((()=>{i(),a(),d=t(r(),1),f=l(),p={title:`Select/BaseSelect`,component:c,tags:[`autodocs`]},m={args:{options:[{label:`Active`,value:`active`},{label:`Paused`,value:`paused`},{label:`Archived`,value:`archived`}],placeholder:`Select status`,className:`max-w-xs`,clearable:!0},render:function(e,t){let{BaseSelect:n}=t.globals.profile===`coffee`?s:o,[r,i]=(0,d.useState)(e.value??null);return(0,f.jsx)(n,{...e,value:r,onChange:i})}},h={...m,args:{...m.args,multiple:!0}},g={...m,args:{...m.args,value:`active`}},_={...m,args:{...m.args,multiple:!0,value:[`active`,`paused`]}},v={...m,args:{...m.args,disabled:!0,value:`paused`}},y={...m,args:{...m.args,options:[{label:`Active`,value:`active`},{label:`Paused`,value:`paused`,disabled:!0},{label:`Archived`,value:`archived`}]}},b=[`Default`,`Multiple`,`Selected`,`SelectedMultiple`,`Disabled`,`DisabledOption`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, multiple: true } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, value: 'active' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, multiple: true, value: ['active', 'paused'] },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, disabled: true, value: 'paused' },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    ...Default.args,
    options: [
      { label: 'Active', value: 'active' },
      { label: 'Paused', value: 'paused', disabled: true },
      { label: 'Archived', value: 'archived' },
    ],
  },
}`,...y.parameters?.docs?.source}}}}));x();export{m as Default,v as Disabled,y as DisabledOption,h as Multiple,g as Selected,_ as SelectedMultiple,b as __namedExportsOrder,p as default,x as n,u as t};