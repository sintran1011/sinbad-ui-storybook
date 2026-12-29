import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,n as i,o as a,rt as o,t as s}from"./coffee-DTne4SGB.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l,u,d,f,p,m;e((()=>{r(),i(),l=t(n(),1),u=c(),d={title:`DatePicker/Calendar`,component:o,tags:[`autodocs`]},f={args:{mode:`single`,className:`w-fit`},render:function(e,t){let{Calendar:n}=t.globals.profile===`coffee`?s:a;return(0,u.jsx)(n,{...e})}},p={render:function(e,t){let{Calendar:n}=t.globals.profile===`coffee`?s:a,[r,i]=(0,l.useState)([new Date(2026,11,8),new Date(2026,11,15)]),[o,c]=(0,l.useState)({from:new Date(2026,11,8),to:new Date(2026,11,16)});return(0,u.jsxs)(`div`,{className:`flex flex-wrap gap-5`,children:[(0,u.jsxs)(`div`,{className:`space-y-2`,children:[(0,u.jsx)(`p`,{className:`text-sm`,children:`Multiple dates`}),(0,u.jsx)(n,{mode:`multiple`,selected:r,onSelect:i,defaultMonth:new Date(2026,11,1)})]}),(0,u.jsxs)(`div`,{className:`space-y-2`,children:[(0,u.jsx)(`p`,{className:`text-sm`,children:`Date range`}),(0,u.jsx)(n,{mode:`range`,selected:o,onSelect:c,defaultMonth:new Date(2026,11,1)})]}),(0,u.jsxs)(`div`,{className:`space-y-2`,children:[(0,u.jsx)(`p`,{className:`text-sm`,children:`Disabled weekends`}),(0,u.jsx)(n,{mode:`single`,disabled:{dayOfWeek:[0,6]}})]})]})}},m=[`Default`,`MultipleAndRange`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { mode: 'single', className: 'w-fit' },
  render: function Demo(args, context) {
    const { Calendar } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Calendar {...args} />
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { Calendar } = context.globals.profile === 'coffee' ? Coffee : Trading
    const [days, setDays] = useState<Date[] | undefined>([
      new Date(2026, 11, 8),
      new Date(2026, 11, 15),
    ])
    const [range, setRange] = useState<DateRange | undefined>({
      from: new Date(2026, 11, 8),
      to: new Date(2026, 11, 16),
    })
    return (
      <div className="flex flex-wrap gap-5">
        <div className="space-y-2">
          <p className="text-sm">Multiple dates</p>
          <Calendar
            mode="multiple"
            selected={days}
            onSelect={setDays}
            defaultMonth={new Date(2026, 11, 1)}
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm">Date range</p>
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            defaultMonth={new Date(2026, 11, 1)}
          />
        </div>
        <div className="space-y-2">
          <p className="text-sm">Disabled weekends</p>
          <Calendar mode="single" disabled={{ dayOfWeek: [0, 6] }} />
        </div>
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}))();export{f as Default,p as MultipleAndRange,m as __namedExportsOrder,d as default};