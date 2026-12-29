import{n as e,o as t}from"./chunk-zsgVPwQN.js";import{t as n}from"./react-CWGYqHWL.js";import{a as r,ct as i,n as a,o,st as s,t as c}from"./coffee-DTne4SGB.js";import{t as l}from"./jsx-runtime-CM0gwDA6.js";var u,d,f,p,m,h,g;e((()=>{u=t(n(),1),r(),a(),d=l(),f=[{id:`alpha`,name:`Alpha`,value:48,...i(0)},{id:`beta`,name:`Beta`,value:32,...i(1)},{id:`gamma`,name:`Gamma`,value:20,...i(2)}],p={title:`Chart/DonutChart`,component:s,tags:[`autodocs`],args:{name:`Distribution`,items:f,ariaLabel:`Distribution chart`}},m={render:function(e,t){let{DonutChart:n}=t.globals.profile===`coffee`?c:o;return(0,d.jsx)(n,{...e,center:(0,d.jsx)(`span`,{className:`text-xl font-bold`,children:`100`})})}},h={render:function(e,t){let{DonutChart:n,DonutChartLegendItem:r}=t.globals.profile===`coffee`?c:o,[i,a]=(0,u.useState)(null),s=e=>a(t=>e&&e!==t?e:null);return(0,d.jsxs)(`div`,{className:`space-y-3`,children:[(0,d.jsx)(n,{...e,selectedId:i,onSelect:s,center:(0,d.jsx)(`span`,{className:`font-bold`,children:f.find(e=>e.id===i)?.name??`All`})}),(0,d.jsx)(`div`,{className:`grid gap-2 desktop:grid-cols-3`,children:f.map(e=>(0,d.jsx)(r,{label:e.name,icon:(0,d.jsx)(`span`,{className:`size-3 rounded-full`,style:{backgroundColor:e.accentColor}}),percentage:e.value+`%`,description:e.value,selected:e.id===i,onClick:()=>s(e.id)},e.id))})]})}},g=[`Default`,`Selectable`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { DonutChart } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <DonutChart {...args} center={<span className="text-xl font-bold">100</span>} />
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { DonutChart, DonutChartLegendItem } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    const [selected, setSelected] = useState<string | null>(null)
    const toggle = (id: string | undefined) =>
      setSelected((current) => (id && id !== current ? id : null))
    return (
      <div className="space-y-3">
        <DonutChart
          {...args}
          selectedId={selected}
          onSelect={toggle}
          center={
            <span className="font-bold">
              {items.find((item) => item.id === selected)?.name ?? 'All'}
            </span>
          }
        />
        <div className="grid gap-2 desktop:grid-cols-3">
          {items.map((item) => (
            <DonutChartLegendItem
              key={item.id}
              label={item.name}
              icon={
                <span
                  className="size-3 rounded-full"
                  style={{ backgroundColor: item.accentColor }}
                />
              }
              percentage={item.value + '%'}
              description={item.value}
              selected={item.id === selected}
              onClick={() => toggle(item.id)}
            />
          ))}
        </div>
      </div>
    )
  },
}`,...h.parameters?.docs?.source}}}}))();export{m as Default,h as Selectable,g as __namedExportsOrder,p as default};