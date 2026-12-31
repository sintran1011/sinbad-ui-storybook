import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Ct as n,Gt as r,a as i,i as a,n as o,tn as s}from"./coffee-OzGVkF_d.js";import{t as c}from"./jsx-runtime-CM0gwDA6.js";var l=t({Colors:()=>p,Default:()=>f,__namedExportsOrder:()=>m,default:()=>d}),u,d,f,p,m,h=e((()=>{r(),i(),o(),u=c(),d={title:`Card/SummaryCard`,component:n,tags:[`autodocs`],args:{title:`Balance`,value:`$1,250`,rawValue:1250,tone:`blue`,icon:s}},f={render:function(e,t){return t.globals.profile===`coffee`?(0,u.jsx)(a,{label:`Balance`,value:`1.250.000 ₫`,tone:`emerald`,icon:s}):(0,u.jsx)(n,{...e})}},p={render:function(e,t){return(0,u.jsx)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4`,children:t.globals.profile===`coffee`?[`emerald`,`orange`,`yellow`,`rose`].map(e=>(0,u.jsx)(a,{label:e,value:`1.250.000 ₫`,description:`Summary amount`,tone:e,icon:s},e)):[`blue`,`emerald`,`violet`,`amber`,`red`,`cyan`,`orange`,`pink`].map(e=>(0,u.jsx)(n,{title:e,value:`$1,250`,rawValue:1250,tone:e,icon:s},e))})}},m=[`Default`,`Colors`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    return context.globals.profile === 'coffee' ? (
      <Coffee.SummaryCard label="Balance" value="1.250.000 ₫" tone="emerald" icon={Banknote} />
    ) : (
      <Trading.SummaryCard {...args} />
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    return (
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {context.globals.profile === 'coffee'
          ? (['emerald', 'orange', 'yellow', 'rose'] as const).map((tone) => (
              <Coffee.SummaryCard
                key={tone}
                label={tone}
                value="1.250.000 ₫"
                description="Summary amount"
                tone={tone}
                icon={Banknote}
              />
            ))
          : (['blue', 'emerald', 'violet', 'amber', 'red', 'cyan', 'orange', 'pink'] as const).map(
              (tone) => (
                <Trading.SummaryCard
                  key={tone}
                  title={tone}
                  value="$1,250"
                  rawValue={1250}
                  tone={tone}
                  icon={Banknote}
                />
              ),
            )}
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}));h();export{p as Colors,f as Default,m as __namedExportsOrder,d as default,h as n,l as t};