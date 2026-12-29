import{n as e}from"./chunk-zsgVPwQN.js";import{Ct as t,Gt as n,a as r,en as i,i as a,n as o}from"./coffee-DTne4SGB.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c,l,u,d,f;e((()=>{n(),r(),o(),c=s(),l={title:`Card/SummaryCard`,component:t,tags:[`autodocs`],args:{title:`Balance`,value:`$1,250`,rawValue:1250,tone:`blue`,icon:i}},u={render:function(e,n){return n.globals.profile===`coffee`?(0,c.jsx)(a,{label:`Balance`,value:`1.250.000 ₫`,tone:`emerald`,icon:i}):(0,c.jsx)(t,{...e})}},d={render:function(e,n){return(0,c.jsx)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4`,children:n.globals.profile===`coffee`?[`emerald`,`orange`,`yellow`,`rose`].map(e=>(0,c.jsx)(a,{label:e,value:`1.250.000 ₫`,description:`Summary amount`,tone:e,icon:i},e)):[`blue`,`emerald`,`violet`,`amber`,`red`,`cyan`,`orange`,`pink`].map(e=>(0,c.jsx)(t,{title:e,value:`$1,250`,rawValue:1250,tone:e,icon:i},e))})}},f=[`Default`,`Colors`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: function Demo(args, context) {
    return context.globals.profile === 'coffee' ? (
      <Coffee.SummaryCard label="Balance" value="1.250.000 ₫" tone="emerald" icon={Banknote} />
    ) : (
      <Trading.SummaryCard {...args} />
    )
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}}))();export{d as Colors,u as Default,f as __namedExportsOrder,l as default};