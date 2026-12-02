'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ui=fs.readFileSync('Sources/TestViewController.m','utf8');
test('Server and Cluster show compact fee layout only for actual server groups; all other cards omit original fee',()=>{
 const cluster=ui.slice(ui.indexOf('for(NSDictionary *rec in self.clusterRecommendationItems)'),ui.indexOf('- (NSString *)cardIdentityForItem:'));
 assert.ok(cluster.includes('shippingFeeRows'));
 assert.doesNotMatch(cluster,/apfOriginalFeeLabel|apfCompactFeeRows|compactServerGroup/);
 assert.doesNotMatch(ui,/Tiền công gốc:/);
 const card=ui.slice(ui.indexOf('BOOL singleMode='),ui.indexOf('NSDictionary *extra=[item[@"displayInfo"]'));
 assert.match(card,/BOOL compactServerGroup=\(\[mode isEqualToString:@"server"\]\|\|clusterMode\)&&\[item\[@"type"\] isEqualToString:@"server_group"\];/);
 assert.match(card,/if\(compactServerGroup\)\{\s*UILabel \*originalFee=\[self apfOriginalFeeLabel:item\[@"totalEarnings"\] shipping:shippingFee sourceGroup:NO\];\s*if\(originalFee\)\[body addArrangedSubview:originalFee\];\s*\}\s*NSArray \*feeRows/);
 assert.match(card,/if\(!compactServerGroup\)\{\s*for\(NSDictionary \*feeRow in feeRows\)/);
 assert.match(card,/if\(compactServerGroup\)\{\s*UIStackView \*compactFeeRows=\[self apfCompactFeeRows:feeRows\]/);
 assert.equal((ui.match(/\[self apfOriginalFeeLabel:/g)||[]).length,1);
 assert.equal((ui.match(/\[self apfCompactFeeRows:/g)||[]).length,1);
});
