import{n as e,o as t,r as n}from"./chunk-zsgVPwQN.js";import{t as r}from"./react-CWGYqHWL.js";import{a as i,ct as a,n as o,o as s,st as c,t as l}from"./coffee-B5WoxL2u.js";import{t as u}from"./jsx-runtime-CM0gwDA6.js";var d=n({Default:()=>g,Selectable:()=>_,__namedExportsOrder:()=>v,default:()=>h}),f,p,m,h,g,_,v,y=e((()=>{f=t(r(),1),i(),o(),p=u(),m=[{id:`alpha`,name:`Alpha`,value:48,...a(0)},{id:`beta`,name:`Beta`,value:32,...a(1)},{id:`gamma`,name:`Gamma`,value:20,...a(2)}],h={title:`Chart/DonutChart`,component:c,tags:[`autodocs`],args:{name:`Distribution`,items:m,ariaLabel:`Distribution chart`}},g={render:function(e,t){let{DonutChart:n}=t.globals.profile===`coffee`?l:s;return(0,p.jsx)(n,{...e,center:(0,p.jsx)(`span`,{className:`text-xl font-bold`,children:`100`})})}},_={render:function(e,t){let{DonutChart:n,DonutChartLegendItem:r}=t.globals.profile===`coffee`?l:s,[i,a]=(0,f.useState)(null),o=e=>a(t=>e&&e!==t?e:null);return(0,p.jsxs)(`div`,{className:`space-y-3`,children:[(0,p.jsx)(n,{...e,selectedId:i,onSelect:o,center:(0,p.jsx)(`span`,{className:`font-bold`,children:m.find(e=>e.id===i)?.name??`All`})}),(0,p.jsx)(`div`,{className:`grid gap-2 desktop:grid-cols-3`,children:m.map(e=>(0,p.jsx)(r,{label:e.name,icon:(0,p.jsx)(`span`,{className:`size-3 rounded-full`,style:{backgroundColor:e.accentColor}}),percentage:e.value+`%`,description:e.value,selected:e.id===i,onClick:()=>o(e.id)},e.id))})]})}},v=[`Default`,`Selectable`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { DonutChart } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <DonutChart {...args} center={<span className="text-xl font-bold">100</span>} />
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}}}));y();export{g as Default,_ as Selectable,v as __namedExportsOrder,h as default,y as n,d as t};