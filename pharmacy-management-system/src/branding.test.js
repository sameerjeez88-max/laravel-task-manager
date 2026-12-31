const test=require('node:test');const assert=require('node:assert');
const {validateBranding,renderBrandHeader,renderInvoiceFooter}=require('./branding.js');
test('client logo and address render automatically',()=>{
  const {branding,valid}=validateBranding({businessName:'Client Business',logoUrl:'/uploads/client-logo.png',address:'45 Market Road, Lahore'});
  assert.equal(valid,true);
  assert.match(renderBrandHeader(branding),/client-logo\.png/);
  assert.match(renderBrandHeader(branding),/45 Market Road, Lahore/);
  assert.match(renderInvoiceFooter(branding),/Client Business/);
});
test('invalid branding values are rejected',()=>{
  const {valid,errors}=validateBranding({primaryColor:'red',currency:'dollars',email:'not-an-email'});
  assert.equal(valid,false);assert.ok(errors.length>=3);
});
