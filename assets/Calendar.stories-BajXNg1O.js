import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,n as a,o,rt as s,t as c}from"./coffee-BMbkrrZY.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u=n({Default:()=>m,MultipleAndRange:()=>h,__namedExportsOrder:()=>g,default:()=>p}),d,f,p,m,h,g,_=e((()=>{i(),a(),d=t(r(),1),f=l(),p={title:`DatePicker/Calendar`,component:s,tags:[`autodocs`]},m={args:{mode:`single`,className:`w-fit`},render:function(e,t){let{Calendar:n}=t.globals.profile===`coffee`?c:o;return(0,f.jsx)(n,{...e})}},h={render:function(e,t){let{Calendar:n}=t.globals.profile===`coffee`?c:o,[r,i]=(0,d.useState)([new Date(2026,11,8),new Date(2026,11,15)]),[a,s]=(0,d.useState)({from:new Date(2026,11,8),to:new Date(2026,11,16)});return(0,f.jsxs)(`div`,{className:`flex flex-wrap gap-5`,children:[(0,f.jsxs)(`div`,{className:`space-y-2`,children:[(0,f.jsx)(`p`,{className:`text-sm`,children:`Multiple dates`}),(0,f.jsx)(n,{mode:`multiple`,selected:r,onSelect:i,defaultMonth:new Date(2026,11,1)})]}),(0,f.jsxs)(`div`,{className:`space-y-2`,children:[(0,f.jsx)(`p`,{className:`text-sm`,children:`Date range`}),(0,f.jsx)(n,{mode:`range`,selected:a,onSelect:s,defaultMonth:new Date(2026,11,1)})]}),(0,f.jsxs)(`div`,{className:`space-y-2`,children:[(0,f.jsx)(`p`,{className:`text-sm`,children:`Disabled weekends`}),(0,f.jsx)(n,{mode:`single`,disabled:{dayOfWeek:[0,6]}})]})]})}},g=[`Default`,`MultipleAndRange`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { mode: 'single', className: 'w-fit' },
  render: function Demo(args, context) {
    const { Calendar } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <Calendar {...args} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}}}));_();export{m as Default,h as MultipleAndRange,g as __namedExportsOrder,p as default,_ as n,u as t};