import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{a as n,d as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Completed:()=>p,Default:()=>d,Horizontal:()=>f,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{n(),i(),l=s(),u={title:`Timeline/Timeline`,component:r,tags:[`autodocs`]},d={args:{defaultValue:2,orientation:`vertical`},render:function(e,t){let{Timeline:n,TimelineItem:r,TimelineHeader:i,TimelineTitle:s,TimelineDate:c,TimelineContent:u,TimelineIndicator:d,TimelineSeparator:f}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e,className:`max-w-lg`,children:[`Created`,`Reviewed`,`Approved`].map((e,t)=>(0,l.jsxs)(r,{step:t+1,children:[(0,l.jsxs)(i,{children:[(0,l.jsxs)(c,{children:[`Dec `,t+1]}),(0,l.jsx)(s,{children:e})]}),(0,l.jsx)(u,{children:`Event details`}),(0,l.jsx)(d,{}),(0,l.jsx)(f,{})]},e))})}},f={...d,args:{...d.args,orientation:`horizontal`}},p={...d,args:{...d.args,defaultValue:4}},m=[`Default`,`Horizontal`,`Completed`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: 2, orientation: 'vertical' },
  render: function Demo(args, context) {
    const {
      Timeline,
      TimelineItem,
      TimelineHeader,
      TimelineTitle,
      TimelineDate,
      TimelineContent,
      TimelineIndicator,
      TimelineSeparator,
    } = context.globals.profile === 'coffee' ? Coffee : Trading

    return (
      <Timeline {...args} className="max-w-lg">
        {['Created', 'Reviewed', 'Approved'].map((title, index) => (
          <TimelineItem key={title} step={index + 1}>
            <TimelineHeader>
              <TimelineDate>Dec {index + 1}</TimelineDate>
              <TimelineTitle>{title}</TimelineTitle>
            </TimelineHeader>
            <TimelineContent>Event details</TimelineContent>
            <TimelineIndicator />
            <TimelineSeparator />
          </TimelineItem>
        ))}
      </Timeline>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, orientation: 'horizontal' },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, defaultValue: 4 } }`,...p.parameters?.docs?.source}}}}));h();export{p as Completed,d as Default,f as Horizontal,m as __namedExportsOrder,u as default,h as n,c as t};