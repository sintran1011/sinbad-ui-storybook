import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{St as n,_t as r,a as i,bt as a,dt as o,ft as s,gt as c,ht as l,lt as u,mt as d,n as f,o as p,pt as m,t as h,ut as g,vt as _,xt as v,yt as y}from"./coffee-B5WoxL2u.js";import{t as b}from"./jsx-runtime-CM0gwDA6.js";var x=t({Areas:()=>O,Default:()=>w,Donut:()=>k,Lines:()=>D,__namedExportsOrder:()=>A,default:()=>C}),S,C,w,T,E,D,O,k,A,j=e((()=>{i(),f(),g(),S=b(),C={title:`Chart/Chart`,component:u,tags:[`autodocs`],args:{config:{},children:null}},w={render:function(e,t){let{ChartContainer:n,ChartTooltip:i,ChartTooltipContent:a}=t.globals.profile===`coffee`?h:p;return(0,S.jsx)(n,{config:{value:{label:`Value`,color:`#2563eb`}},className:`h-64 max-w-lg`,children:(0,S.jsxs)(m,{data:[{name:`Jan`,value:16},{name:`Feb`,value:21},{name:`Mar`,value:14}],children:[(0,S.jsx)(c,{dataKey:`name`}),(0,S.jsx)(r,{dataKey:`value`,fill:`var(--color-value)`,radius:[4,4,0,0]}),(0,S.jsx)(i,{content:(0,S.jsx)(a,{})})]})})}},T=[{month:`Jan`,revenue:24,costs:17},{month:`Feb`,revenue:32,costs:19},{month:`Mar`,revenue:28,costs:21},{month:`Apr`,revenue:40,costs:23},{month:`May`,revenue:44,costs:25},{month:`Jun`,revenue:52,costs:27}],E={revenue:{label:`Revenue`,color:`#60a5fa`},costs:{label:`Costs`,color:`#f59e0b`}},D={render:function(e,t){let{ChartContainer:r,ChartTooltip:i,ChartTooltipContent:o}=t.globals.profile===`coffee`?h:p;return(0,S.jsx)(r,{config:E,className:`h-72 max-w-2xl`,children:(0,S.jsxs)(d,{data:T,children:[(0,S.jsx)(a,{vertical:!1}),(0,S.jsx)(c,{dataKey:`month`}),(0,S.jsx)(l,{}),(0,S.jsx)(i,{content:(0,S.jsx)(o,{})}),(0,S.jsx)(n,{formatter:e=>E[e]?.label??e}),(0,S.jsx)(y,{dataKey:`revenue`,stroke:`var(--color-revenue)`,strokeWidth:2,type:`monotone`}),(0,S.jsx)(y,{dataKey:`costs`,stroke:`var(--color-costs)`,strokeWidth:2,type:`monotone`})]})})}},O={render:function(e,t){let{ChartContainer:n,ChartTooltip:r,ChartTooltipContent:i}=t.globals.profile===`coffee`?h:p;return(0,S.jsx)(n,{config:E,className:`h-72 max-w-2xl`,children:(0,S.jsxs)(o,{data:T,children:[(0,S.jsx)(a,{vertical:!1}),(0,S.jsx)(c,{dataKey:`month`}),(0,S.jsx)(l,{}),(0,S.jsx)(r,{content:(0,S.jsx)(i,{})}),(0,S.jsx)(_,{dataKey:`revenue`,type:`monotone`,fill:`var(--color-revenue)`,fillOpacity:.25,stroke:`var(--color-revenue)`,strokeWidth:2}),(0,S.jsx)(_,{dataKey:`costs`,type:`monotone`,fill:`var(--color-costs)`,fillOpacity:.15,stroke:`var(--color-costs)`})]})})}},k={render:function(e,t){let{ChartContainer:r,ChartTooltip:i,ChartTooltipContent:a}=t.globals.profile===`coffee`?h:p,o={coffee:{label:`Coffee`,color:`#60a5fa`},tea:{label:`Tea`,color:`#34d399`},other:{label:`Other`,color:`#f59e0b`}};return(0,S.jsx)(r,{config:o,className:`h-72 max-w-lg`,children:(0,S.jsxs)(s,{children:[(0,S.jsx)(v,{data:[{name:`coffee`,value:52,fill:`var(--color-coffee)`},{name:`tea`,value:34,fill:`var(--color-tea)`},{name:`other`,value:14,fill:`var(--color-other)`}],dataKey:`value`,nameKey:`name`,innerRadius:55,outerRadius:95,paddingAngle:3}),(0,S.jsx)(i,{content:(0,S.jsx)(a,{nameKey:`name`})}),(0,S.jsx)(n,{formatter:e=>o[e]?.label??e})]})})}},A=[`Default`,`Lines`,`Areas`,`Donut`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    const { ChartContainer, ChartTooltip, ChartTooltipContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <ChartContainer
        config={{ value: { label: 'Value', color: '#2563eb' } }}
        className="h-64 max-w-lg"
      >
        <BarChart
          data={[
            { name: 'Jan', value: 16 },
            { name: 'Feb', value: 21 },
            { name: 'Mar', value: 14 },
          ]}
        >
          <XAxis dataKey="name" />
          <Bar dataKey="value" fill="var(--color-value)" radius={[4, 4, 0, 0]} />
          <ChartTooltip content={<ChartTooltipContent />} />
        </BarChart>
      </ChartContainer>
    )
  },
}`,...w.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { ChartContainer, ChartTooltip, ChartTooltipContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <ChartContainer config={seriesConfig} className="h-72 max-w-2xl">
        <LineChart data={monthlyData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" />
          <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Legend
            formatter={(value) => seriesConfig[value as keyof typeof seriesConfig]?.label ?? value}
          />
          <Line dataKey="revenue" stroke="var(--color-revenue)" strokeWidth={2} type="monotone" />
          <Line dataKey="costs" stroke="var(--color-costs)" strokeWidth={2} type="monotone" />
        </LineChart>
      </ChartContainer>
    )
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { ChartContainer, ChartTooltip, ChartTooltipContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <ChartContainer config={seriesConfig} className="h-72 max-w-2xl">
        <AreaChart data={monthlyData}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="month" />
          <YAxis />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Area
            dataKey="revenue"
            type="monotone"
            fill="var(--color-revenue)"
            fillOpacity={0.25}
            stroke="var(--color-revenue)"
            strokeWidth={2}
          />
          <Area
            dataKey="costs"
            type="monotone"
            fill="var(--color-costs)"
            fillOpacity={0.15}
            stroke="var(--color-costs)"
          />
        </AreaChart>
      </ChartContainer>
    )
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { ChartContainer, ChartTooltip, ChartTooltipContent } =
      context.globals.profile === 'coffee' ? Coffee : Trading
    const config = {
      coffee: { label: 'Coffee', color: '#60a5fa' },
      tea: { label: 'Tea', color: '#34d399' },
      other: { label: 'Other', color: '#f59e0b' },
    }
    return (
      <ChartContainer config={config} className="h-72 max-w-lg">
        <PieChart>
          <Pie
            data={[
              { name: 'coffee', value: 52, fill: 'var(--color-coffee)' },
              { name: 'tea', value: 34, fill: 'var(--color-tea)' },
              { name: 'other', value: 14, fill: 'var(--color-other)' },
            ]}
            dataKey="value"
            nameKey="name"
            innerRadius={55}
            outerRadius={95}
            paddingAngle={3}
          />
          <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
          <Legend formatter={(value) => config[value as keyof typeof config]?.label ?? value} />
        </PieChart>
      </ChartContainer>
    )
  },
}`,...k.parameters?.docs?.source}}}}));j();export{O as Areas,w as Default,k as Donut,D as Lines,A as __namedExportsOrder,C as default,j as n,x as t};