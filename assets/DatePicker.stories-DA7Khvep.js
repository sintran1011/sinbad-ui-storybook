import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,at as i,it as a,n as o,o as s,ot as c,t as l,tt as u}from"./coffee-DTne4SGB.js";import{t as d}from"./jsx-runtime-CM0gwDA6.js";var f,p,m,h,g,_,v,y,b,x,S;e((()=>{r(),o(),a(),f=t(n(),1),p=d(),m={title:`DatePicker/DatePicker`,component:u,tags:[`autodocs`],argTypes:{mode:{control:`select`,options:[`date`,`range`,`week`,`month`]}}},h={args:{mode:`date`,placeholder:`Choose a date`},render:function(e,t){let{DatePicker:n}=t.globals.profile===`coffee`?l:s;return(0,p.jsx)(n,{...e})}},g={...h,args:{...h.args,mode:`range`}},_={...h,args:{...h.args,mode:`month`}},v={...h,args:{...h.args,mode:`week`}},y={render:function(e,t){let{DatePicker:n}=t.globals.profile===`coffee`?l:s;return(0,p.jsx)(`div`,{className:`flex max-w-full flex-wrap gap-4`,children:[`date`,`range`,`week`,`month`].map(e=>(0,p.jsx)(n,{mode:e,placeholder:`Choose `+e},e))})}},b={...h,args:{...h.args,disabled:!0}},x={args:{mode:`range`},render:function(e,t){let{DatePicker:n}=t.globals.profile===`coffee`?l:s,[r,a]=(0,f.useState)(()=>({from:i(new Date,7),to:c(new Date,7)}));return(0,p.jsx)(n,{mode:`range`,value:r,onChange:e=>a(e&&`from`in e?e:void 0)})}},S=[`Default`,`Range`,`Month`,`Week`,`Modes`,`Disabled`,`RangeWithToday`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { mode: 'date', placeholder: 'Choose a date' },
  render: function Demo(args, context) {
    const { DatePicker } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <DatePicker {...args} />
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, mode: 'range' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, mode: 'month' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, mode: 'week' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, disabled: true } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}}}))();export{h as Default,b as Disabled,y as Modes,_ as Month,g as Range,x as RangeWithToday,v as Week,S as __namedExportsOrder,m as default};