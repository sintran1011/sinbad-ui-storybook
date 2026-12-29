import{n as e}from"./chunk-zsgVPwQN.js";import{a as t,d as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{t(),r(),s=o(),c={title:`Timeline/Timeline`,component:n,tags:[`autodocs`]},l={args:{defaultValue:2,orientation:`vertical`},render:function(e,t){let{Timeline:n,TimelineItem:r,TimelineHeader:o,TimelineTitle:c,TimelineDate:l,TimelineContent:u,TimelineIndicator:d,TimelineSeparator:f}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e,className:`max-w-lg`,children:[`Created`,`Reviewed`,`Approved`].map((e,t)=>(0,s.jsxs)(r,{step:t+1,children:[(0,s.jsxs)(o,{children:[(0,s.jsxs)(l,{children:[`Dec `,t+1]}),(0,s.jsx)(c,{children:e})]}),(0,s.jsx)(u,{children:`Event details`}),(0,s.jsx)(d,{}),(0,s.jsx)(f,{})]},e))})}},u={...l,args:{...l.args,orientation:`horizontal`}},d={...l,args:{...l.args,defaultValue:4}},f=[`Default`,`Horizontal`,`Completed`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, orientation: 'horizontal' },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ ...Default, args: { ...Default.args, defaultValue: 4 } }`,...d.parameters?.docs?.source}}}}))();export{d as Completed,l as Default,u as Horizontal,f as __namedExportsOrder,c as default};