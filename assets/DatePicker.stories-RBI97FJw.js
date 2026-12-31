import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,at as a,it as o,n as s,o as c,ot as l,t as u,tt as d}from"./coffee-OzGVkF_d.js";import{t as f}from"./jsx-runtime-CM0gwDA6.js";var p=n({Default:()=>_,Disabled:()=>S,Modes:()=>x,Month:()=>y,Range:()=>v,RangeWithToday:()=>C,Week:()=>b,__namedExportsOrder:()=>w,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T=e((()=>{i(),s(),o(),m=t(r(),1),h=f(),g={title:`DatePicker/DatePicker`,component:d,tags:[`autodocs`],argTypes:{mode:{control:`select`,options:[`date`,`range`,`week`,`month`]}}},_={args:{mode:`date`,placeholder:`Choose a date`},render:function(e,t){let{DatePicker:n}=t.globals.profile===`coffee`?u:c;return(0,h.jsx)(n,{...e})}},v={..._,args:{..._.args,mode:`range`}},y={..._,args:{..._.args,mode:`month`}},b={..._,args:{..._.args,mode:`week`}},x={render:function(e,t){let{DatePicker:n}=t.globals.profile===`coffee`?u:c;return(0,h.jsx)(`div`,{className:`flex max-w-full flex-wrap gap-4`,children:[`date`,`range`,`week`,`month`].map(e=>(0,h.jsx)(n,{mode:e,placeholder:`Choose `+e},e))})}},S={..._,args:{..._.args,disabled:!0}},C={args:{mode:`range`},render:function(e,t){let{DatePicker:n}=t.globals.profile===`coffee`?u:c,[r,i]=(0,m.useState)(()=>({from:a(new Date,7),to:l(new Date,7)}));return(0,h.jsx)(n,{mode:`range`,value:r,onChange:e=>i(e&&`from`in e?e:void 0)})}},w=[`Default`,`Range`,`Month`,`Week`,`Modes`,`Disabled`,`RangeWithToday`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { mode: 'date', placeholder: 'Choose a date' },
  render: function Demo(args, context) {
    const { DatePicker } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <DatePicker {...args} />
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, mode: 'range' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, mode: 'month' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, mode: 'week' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { DatePicker } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex max-w-full flex-wrap gap-4">
        {(['date', 'range', 'week', 'month'] as const).map((mode) => (
          <DatePicker key={mode} mode={mode} placeholder={'Choose ' + mode} />
        ))}
      </div>
    )
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { mode: 'range' },
  render: function Demo(_, context) {
    const { DatePicker } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [range, setRange] = useState<Trading.DateRange | undefined>(() => ({
      from: subDays(new Date(), 7),
      to: addDays(new Date(), 7),
    }))
    return (
      <DatePicker
        mode="range"
        value={range}
        onChange={(nextValue) => setRange(nextValue && 'from' in nextValue ? nextValue : undefined)}
      />
    )
  },
}`,...C.parameters?.docs?.source}}}}));T();export{_ as Default,S as Disabled,x as Modes,y as Month,v as Range,C as RangeWithToday,b as Week,w as __namedExportsOrder,g as default,T as n,p as t};