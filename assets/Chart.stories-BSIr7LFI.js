import{n as e}from"./chunk-zsgVPwQN.js";import{St as t,_t as n,a as r,bt as i,dt as a,ft as o,gt as s,ht as c,lt as l,mt as u,n as d,o as f,pt as p,t as m,ut as h,vt as g,xt as _,yt as v}from"./coffee-DTne4SGB.js";import{t as y}from"./jsx-runtime-CM0gwDA6.js";var b,x,S,C,w,T,E,D,O;e((()=>{r(),d(),h(),b=y(),x={title:`Chart/Chart`,component:l,tags:[`autodocs`],args:{config:{},children:null}},S={render:function(e,t){let{ChartContainer:r,ChartTooltip:i,ChartTooltipContent:a}=t.globals.profile===`coffee`?m:f;return(0,b.jsx)(r,{config:{value:{label:`Value`,color:`#2563eb`}},className:`h-64 max-w-lg`,children:(0,b.jsxs)(p,{data:[{name:`Jan`,value:16},{name:`Feb`,value:21},{name:`Mar`,value:14}],children:[(0,b.jsx)(s,{dataKey:`name`}),(0,b.jsx)(n,{dataKey:`value`,fill:`var(--color-value)`,radius:[4,4,0,0]}),(0,b.jsx)(i,{content:(0,b.jsx)(a,{})})]})})}},C=[{month:`Jan`,revenue:24,costs:17},{month:`Feb`,revenue:32,costs:19},{month:`Mar`,revenue:28,costs:21},{month:`Apr`,revenue:40,costs:23},{month:`May`,revenue:44,costs:25},{month:`Jun`,revenue:52,costs:27}],w={revenue:{label:`Revenue`,color:`#60a5fa`},costs:{label:`Costs`,color:`#f59e0b`}},T={render:function(e,n){let{ChartContainer:r,ChartTooltip:a,ChartTooltipContent:o}=n.globals.profile===`coffee`?m:f;return(0,b.jsx)(r,{config:w,className:`h-72 max-w-2xl`,children:(0,b.jsxs)(u,{data:C,children:[(0,b.jsx)(i,{vertical:!1}),(0,b.jsx)(s,{dataKey:`month`}),(0,b.jsx)(c,{}),(0,b.jsx)(a,{content:(0,b.jsx)(o,{})}),(0,b.jsx)(t,{formatter:e=>w[e]?.label??e}),(0,b.jsx)(v,{dataKey:`revenue`,stroke:`var(--color-revenue)`,strokeWidth:2,type:`monotone`}),(0,b.jsx)(v,{dataKey:`costs`,stroke:`var(--color-costs)`,strokeWidth:2,type:`monotone`})]})})}},E={render:function(e,t){let{ChartContainer:n,ChartTooltip:r,ChartTooltipContent:o}=t.globals.profile===`coffee`?m:f;return(0,b.jsx)(n,{config:w,className:`h-72 max-w-2xl`,children:(0,b.jsxs)(a,{data:C,children:[(0,b.jsx)(i,{vertical:!1}),(0,b.jsx)(s,{dataKey:`month`}),(0,b.jsx)(c,{}),(0,b.jsx)(r,{content:(0,b.jsx)(o,{})}),(0,b.jsx)(g,{dataKey:`revenue`,type:`monotone`,fill:`var(--color-revenue)`,fillOpacity:.25,stroke:`var(--color-revenue)`,strokeWidth:2}),(0,b.jsx)(g,{dataKey:`costs`,type:`monotone`,fill:`var(--color-costs)`,fillOpacity:.15,stroke:`var(--color-costs)`})]})})}},D={render:function(e,n){let{ChartContainer:r,ChartTooltip:i,ChartTooltipContent:a}=n.globals.profile===`coffee`?m:f,s={coffee:{label:`Coffee`,color:`#60a5fa`},tea:{label:`Tea`,color:`#34d399`},other:{label:`Other`,color:`#f59e0b`}};return(0,b.jsx)(r,{config:s,className:`h-72 max-w-lg`,children:(0,b.jsxs)(o,{children:[(0,b.jsx)(_,{data:[{name:`coffee`,value:52,fill:`var(--color-coffee)`},{name:`tea`,value:34,fill:`var(--color-tea)`},{name:`other`,value:14,fill:`var(--color-other)`}],dataKey:`value`,nameKey:`name`,innerRadius:55,outerRadius:95,paddingAngle:3}),(0,b.jsx)(i,{content:(0,b.jsx)(a,{nameKey:`name`})}),(0,b.jsx)(t,{formatter:e=>s[e]?.label??e})]})})}},O=[`Default`,`Lines`,`Areas`,`Donut`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}}}))();export{E as Areas,S as Default,D as Donut,T as Lines,O as __namedExportsOrder,x as default};