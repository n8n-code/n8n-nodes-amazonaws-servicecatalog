import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Accept Portfolio Share",
					"value": "Accept Portfolio Share",
					"action": "Accept Portfolio Share",
					"description": "Accepts an offer to share the specified portfolio.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare"
						}
					}
				},
				{
					"name": "Associate Budget With Resource",
					"value": "Associate Budget With Resource",
					"action": "Associate Budget With Resource",
					"description": "Associates the specified budget with the specified resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource"
						}
					}
				},
				{
					"name": "Associate Principal With Portfolio",
					"value": "Associate Principal With Portfolio",
					"action": "Associate Principal With Portfolio",
					"description": "<p>Associates the specified principal ARN with the specified portfolio.</p> <p>If you share the portfolio with principal name sharing enabled, the <code>PrincipalARN</code> association is included in the share. </p> <p>The <code>PortfolioID</code>, <code>PrincipalARN</code>, and <code>PrincipalType</code> parameters are required. </p> <p>You can associate a maximum of 10 Principals with a portfolio using <code>PrincipalType</code> as <code>IAM_PATTERN</code> </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio"
						}
					}
				},
				{
					"name": "Associate Product With Portfolio",
					"value": "Associate Product With Portfolio",
					"action": "Associate Product With Portfolio",
					"description": "<p>Associates the specified product with the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio"
						}
					}
				},
				{
					"name": "Associate Service Action With Provisioning Artifact",
					"value": "Associate Service Action With Provisioning Artifact",
					"action": "Associate Service Action With Provisioning Artifact",
					"description": "Associates a self-service action with a provisioning artifact.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact"
						}
					}
				},
				{
					"name": "Associate Tag Option With Resource",
					"value": "Associate Tag Option With Resource",
					"action": "Associate Tag Option With Resource",
					"description": "Associate the specified TagOption with the specified portfolio or product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource"
						}
					}
				},
				{
					"name": "Batch Associate Service Action With Provisioning Artifact",
					"value": "Batch Associate Service Action With Provisioning Artifact",
					"action": "Batch Associate Service Action With Provisioning Artifact",
					"description": "Associates multiple self-service actions with provisioning artifacts.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact"
						}
					}
				},
				{
					"name": "Batch Disassociate Service Action From Provisioning Artifact",
					"value": "Batch Disassociate Service Action From Provisioning Artifact",
					"action": "Batch Disassociate Service Action From Provisioning Artifact",
					"description": "Disassociates a batch of self-service actions from the specified provisioning artifact.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact"
						}
					}
				},
				{
					"name": "Copy Product",
					"value": "Copy Product",
					"action": "Copy Product",
					"description": "<p>Copies the specified source product to the specified target product or a new product.</p> <p>You can copy a product to the same account or another account. You can copy a product to the same Region or another Region. If you copy a product to another account, you must first share the product in a portfolio using <a>CreatePortfolioShare</a>.</p> <p>This operation is performed asynchronously. To track the progress of the operation, use <a>DescribeCopyProductStatus</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct"
						}
					}
				},
				{
					"name": "Create Constraint",
					"value": "Create Constraint",
					"action": "Create Constraint",
					"description": "<p>Creates a constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint"
						}
					}
				},
				{
					"name": "Create Portfolio",
					"value": "Create Portfolio",
					"action": "Create Portfolio",
					"description": "<p>Creates a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio"
						}
					}
				},
				{
					"name": "Create Portfolio Share",
					"value": "Create Portfolio Share",
					"action": "Create Portfolio Share",
					"description": "<p>Shares the specified portfolio with the specified account or organization node. Shares to an organization node can only be created by the management account of an organization or by a delegated administrator. You can share portfolios to an organization, an organizational unit, or a specific account.</p> <p>Note that if a delegated admin is de-registered, they can no longer create portfolio shares.</p> <p> <code>AWSOrganizationsAccess</code> must be enabled in order to create a portfolio share to an organization node.</p> <p>You can't share a shared resource, including portfolios that contain a shared product.</p> <p>If the portfolio share with the specified account or organization node already exists, this action will have no effect and will not return an error. To update an existing share, you must use the <code> UpdatePortfolioShare</code> API instead. </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare"
						}
					}
				},
				{
					"name": "Create Product",
					"value": "Create Product",
					"action": "Create Product",
					"description": "<p>Creates a product.</p> <p>A delegated admin is authorized to invoke this command.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct"
						}
					}
				},
				{
					"name": "Create Provisioned Product Plan",
					"value": "Create Provisioned Product Plan",
					"action": "Create Provisioned Product Plan",
					"description": "<p>Creates a plan.</p> <p>A plan includes the list of resources to be created (when provisioning a new product) or modified (when updating a provisioned product) when the plan is executed.</p> <p>You can create one plan for each provisioned product. To create a plan for an existing provisioned product, the product status must be AVAILABLE or TAINTED.</p> <p>To view the resource changes in the change set, use <a>DescribeProvisionedProductPlan</a>. To create or modify the provisioned product, use <a>ExecuteProvisionedProductPlan</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan"
						}
					}
				},
				{
					"name": "Create Provisioning Artifact",
					"value": "Create Provisioning Artifact",
					"action": "Create Provisioning Artifact",
					"description": "<p>Creates a provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot create a provisioning artifact for a product that was shared with you.</p> <p>The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> IAM policy permission. This policy permission is required when using the <code>ImportFromPhysicalId</code> template source in the information data section.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact"
						}
					}
				},
				{
					"name": "Create Service Action",
					"value": "Create Service Action",
					"action": "Create Service Action",
					"description": "Creates a self-service action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction"
						}
					}
				},
				{
					"name": "Create Tag Option",
					"value": "Create Tag Option",
					"action": "Create Tag Option",
					"description": "Creates a TagOption.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption"
						}
					}
				},
				{
					"name": "Delete Constraint",
					"value": "Delete Constraint",
					"action": "Delete Constraint",
					"description": "<p>Deletes the specified constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint"
						}
					}
				},
				{
					"name": "Delete Portfolio",
					"value": "Delete Portfolio",
					"action": "Delete Portfolio",
					"description": "<p>Deletes the specified portfolio.</p> <p>You cannot delete a portfolio if it was shared with you or if it has associated products, users, constraints, or shared accounts.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio"
						}
					}
				},
				{
					"name": "Delete Portfolio Share",
					"value": "Delete Portfolio Share",
					"action": "Delete Portfolio Share",
					"description": "<p>Stops sharing the specified portfolio with the specified account or organization node. Shares to an organization node can only be deleted by the management account of an organization or by a delegated administrator.</p> <p>Note that if a delegated admin is de-registered, portfolio shares created from that account are removed.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare"
						}
					}
				},
				{
					"name": "Delete Product",
					"value": "Delete Product",
					"action": "Delete Product",
					"description": "<p>Deletes the specified product.</p> <p>You cannot delete a product if it was shared with you or is associated with a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct"
						}
					}
				},
				{
					"name": "Delete Provisioned Product Plan",
					"value": "Delete Provisioned Product Plan",
					"action": "Delete Provisioned Product Plan",
					"description": "Deletes the specified plan.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan"
						}
					}
				},
				{
					"name": "Delete Provisioning Artifact",
					"value": "Delete Provisioning Artifact",
					"action": "Delete Provisioning Artifact",
					"description": "<p>Deletes the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot delete a provisioning artifact associated with a product that was shared with you. You cannot delete the last provisioning artifact for a product, because a product must have at least one provisioning artifact.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact"
						}
					}
				},
				{
					"name": "Delete Service Action",
					"value": "Delete Service Action",
					"action": "Delete Service Action",
					"description": "Deletes a self-service action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction"
						}
					}
				},
				{
					"name": "Delete Tag Option",
					"value": "Delete Tag Option",
					"action": "Delete Tag Option",
					"description": "<p>Deletes the specified TagOption.</p> <p>You cannot delete a TagOption if it is associated with a product or portfolio.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption"
						}
					}
				},
				{
					"name": "Describe Constraint",
					"value": "Describe Constraint",
					"action": "Describe Constraint",
					"description": "Gets information about the specified constraint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint"
						}
					}
				},
				{
					"name": "Describe Copy Product Status",
					"value": "Describe Copy Product Status",
					"action": "Describe Copy Product Status",
					"description": "Gets the status of the specified copy product operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus"
						}
					}
				},
				{
					"name": "Describe Portfolio",
					"value": "Describe Portfolio",
					"action": "Describe Portfolio",
					"description": "<p>Gets information about the specified portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio"
						}
					}
				},
				{
					"name": "Describe Portfolio Share Status",
					"value": "Describe Portfolio Share Status",
					"action": "Describe Portfolio Share Status",
					"description": "Gets the status of the specified portfolio share operation. This API can only be called by the management account in the organization or by a delegated admin.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus"
						}
					}
				},
				{
					"name": "Describe Portfolio Shares",
					"value": "Describe Portfolio Shares",
					"action": "Describe Portfolio Shares",
					"description": "<p>Returns a summary of each of the portfolio shares that were created for the specified portfolio.</p> <p>You can use this API to determine which accounts or organizational nodes this portfolio have been shared, whether the recipient entity has imported the share, and whether TagOptions are included with the share.</p> <p>The <code>PortfolioId</code> and <code>Type</code> parameters are both required.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares"
						}
					}
				},
				{
					"name": "Describe Product",
					"value": "Describe Product",
					"action": "Describe Product",
					"description": "<p>Gets information about the specified product.</p> <note> <p> Running this operation with administrator access results in a failure. <a>DescribeProductAsAdmin</a> should be used instead. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct"
						}
					}
				},
				{
					"name": "Describe Product As Admin",
					"value": "Describe Product As Admin",
					"action": "Describe Product As Admin",
					"description": "Gets information about the specified product. This operation is run with administrator access.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin"
						}
					}
				},
				{
					"name": "Describe Product View",
					"value": "Describe Product View",
					"action": "Describe Product View",
					"description": "Gets information about the specified product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView"
						}
					}
				},
				{
					"name": "Describe Provisioned Product",
					"value": "Describe Provisioned Product",
					"action": "Describe Provisioned Product",
					"description": "Gets information about the specified provisioned product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct"
						}
					}
				},
				{
					"name": "Describe Provisioned Product Plan",
					"value": "Describe Provisioned Product Plan",
					"action": "Describe Provisioned Product Plan",
					"description": "Gets information about the resource changes for the specified plan.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan"
						}
					}
				},
				{
					"name": "Describe Provisioning Artifact",
					"value": "Describe Provisioning Artifact",
					"action": "Describe Provisioning Artifact",
					"description": "Gets information about the specified provisioning artifact (also known as a version) for the specified product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact"
						}
					}
				},
				{
					"name": "Describe Provisioning Parameters",
					"value": "Describe Provisioning Parameters",
					"action": "Describe Provisioning Parameters",
					"description": "<p>Gets information about the configuration required to provision the specified product using the specified provisioning artifact.</p> <p>If the output contains a TagOption key with an empty list of values, there is a TagOption conflict for that key. The end user cannot take action to fix the conflict, and launch is not blocked. In subsequent calls to <a>ProvisionProduct</a>, do not include conflicted TagOption keys as tags, or this causes the error \"Parameter validation failed: Missing required parameter in Tags[<i>N</i>]:<i>Value</i>\". Tag the provisioned product with the value <code>sc-tagoption-conflict-portfolioId-productId</code>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters"
						}
					}
				},
				{
					"name": "Describe Record",
					"value": "Describe Record",
					"action": "Describe Record",
					"description": "<p>Gets information about the specified request operation.</p> <p>Use this operation after calling a request operation (for example, <a>ProvisionProduct</a>, <a>TerminateProvisionedProduct</a>, or <a>UpdateProvisionedProduct</a>). </p> <note> <p>If a provisioned product was transferred to a new owner using <a>UpdateProvisionedProductProperties</a>, the new owner will be able to describe all past records for that product. The previous owner will no longer be able to describe the records, but will be able to use <a>ListRecordHistory</a> to see the product's history from when he was the owner.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord"
						}
					}
				},
				{
					"name": "Describe Service Action",
					"value": "Describe Service Action",
					"action": "Describe Service Action",
					"description": "Describes a self-service action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction"
						}
					}
				},
				{
					"name": "Describe Service Action Execution Parameters",
					"value": "Describe Service Action Execution Parameters",
					"action": "Describe Service Action Execution Parameters",
					"description": "Finds the default parameters for a specific self-service action on a specific provisioned product and returns a map of the results to the user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters"
						}
					}
				},
				{
					"name": "Describe Tag Option",
					"value": "Describe Tag Option",
					"action": "Describe Tag Option",
					"description": "Gets information about the specified TagOption.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption"
						}
					}
				},
				{
					"name": "Disable AWS Organizations Access",
					"value": "Disable AWS Organizations Access",
					"action": "Disable AWS Organizations Access",
					"description": "<p>Disable portfolio sharing through the Organizations service. This command will not delete your current shares, but prevents you from creating new shares throughout your organization. Current shares are not kept in sync with your organization structure if the structure changes after calling this API. Only the management account in the organization can call this API.</p> <p>You cannot call this API if there are active delegated administrators in the organization.</p> <p>Note that a delegated administrator is not authorized to invoke <code>DisableAWSOrganizationsAccess</code>.</p> <important> <p>If you share an Service Catalog portfolio in an organization within Organizations, and then disable Organizations access for Service Catalog, the portfolio access permissions will not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access will retain access to the previously shared portfolio.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess"
						}
					}
				},
				{
					"name": "Disassociate Budget From Resource",
					"value": "Disassociate Budget From Resource",
					"action": "Disassociate Budget From Resource",
					"description": "Disassociates the specified budget from the specified resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource"
						}
					}
				},
				{
					"name": "Disassociate Principal From Portfolio",
					"value": "Disassociate Principal From Portfolio",
					"action": "Disassociate Principal From Portfolio",
					"description": "<p>Disassociates a previously associated principal ARN from a specified portfolio.</p> <p>The <code>PrincipalType</code> and <code>PrincipalARN</code> must match the <code>AssociatePrincipalWithPortfolio</code> call request details. For example, to disassociate an association created with a <code>PrincipalARN</code> of <code>PrincipalType</code> IAM you must use the <code>PrincipalType</code> IAM when calling <code>DisassociatePrincipalFromPortfolio</code>. </p> <p>For portfolios that have been shared with principal name sharing enabled: after disassociating a principal, share recipient accounts will no longer be able to provision products in this portfolio using a role matching the name of the associated principal. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio"
						}
					}
				},
				{
					"name": "Disassociate Product From Portfolio",
					"value": "Disassociate Product From Portfolio",
					"action": "Disassociate Product From Portfolio",
					"description": "<p>Disassociates the specified product from the specified portfolio. </p> <p>A delegated admin is authorized to invoke this command.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio"
						}
					}
				},
				{
					"name": "Disassociate Service Action From Provisioning Artifact",
					"value": "Disassociate Service Action From Provisioning Artifact",
					"action": "Disassociate Service Action From Provisioning Artifact",
					"description": "Disassociates the specified self-service action association from the specified provisioning artifact.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact"
						}
					}
				},
				{
					"name": "Disassociate Tag Option From Resource",
					"value": "Disassociate Tag Option From Resource",
					"action": "Disassociate Tag Option From Resource",
					"description": "Disassociates the specified TagOption from the specified resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource"
						}
					}
				},
				{
					"name": "Enable AWS Organizations Access",
					"value": "Enable AWS Organizations Access",
					"action": "Enable AWS Organizations Access",
					"description": "<p>Enable portfolio sharing feature through Organizations. This API will allow Service Catalog to receive updates on your organization in order to sync your shares with the current structure. This API can only be called by the management account in the organization.</p> <p>When you call this API, Service Catalog calls <code>organizations:EnableAWSServiceAccess</code> on your behalf so that your shares stay in sync with any changes in your Organizations structure.</p> <p>Note that a delegated administrator is not authorized to invoke <code>EnableAWSOrganizationsAccess</code>.</p> <important> <p>If you have previously disabled Organizations access for Service Catalog, and then enable access again, the portfolio access permissions might not sync with the latest changes to the organization structure. Specifically, accounts that you removed from the organization after disabling Service Catalog access, and before you enabled access again, can retain access to the previously shared portfolio. As a result, an account that has been removed from the organization might still be able to create or manage Amazon Web Services resources when it is no longer authorized to do so. Amazon Web Services is working to resolve this issue.</p> </important>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess"
						}
					}
				},
				{
					"name": "Execute Provisioned Product Plan",
					"value": "Execute Provisioned Product Plan",
					"action": "Execute Provisioned Product Plan",
					"description": "Provisions or modifies a product based on the resource changes for the specified plan.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan"
						}
					}
				},
				{
					"name": "Execute Provisioned Product Service Action",
					"value": "Execute Provisioned Product Service Action",
					"action": "Execute Provisioned Product Service Action",
					"description": "Executes a self-service action against a provisioned product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction"
						}
					}
				},
				{
					"name": "Get AWS Organizations Access Status",
					"value": "Get AWS Organizations Access Status",
					"action": "Get AWS Organizations Access Status",
					"description": "Get the Access Status for Organizations portfolio share feature. This API can only be called by the management account in the organization or by a delegated admin.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus"
						}
					}
				},
				{
					"name": "Get Provisioned Product Outputs",
					"value": "Get Provisioned Product Outputs",
					"action": "Get Provisioned Product Outputs",
					"description": "This API takes either a <code>ProvisonedProductId</code> or a <code>ProvisionedProductName</code>, along with a list of one or more output keys, and responds with the key/value pairs of those outputs.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs"
						}
					}
				},
				{
					"name": "Import As Provisioned Product",
					"value": "Import As Provisioned Product",
					"action": "Import As Provisioned Product",
					"description": "<p> Requests the import of a resource as an Service Catalog provisioned product that is associated to an Service Catalog product and provisioning artifact. Once imported, all supported governance actions are supported on the provisioned product. </p> <p> Resource import only supports CloudFormation stack ARNs. CloudFormation StackSets, and non-root nested stacks are not supported. </p> <p> The CloudFormation stack must have one of the following statuses to be imported: <code>CREATE_COMPLETE</code>, <code>UPDATE_COMPLETE</code>, <code>UPDATE_ROLLBACK_COMPLETE</code>, <code>IMPORT_COMPLETE</code>, and <code>IMPORT_ROLLBACK_COMPLETE</code>. </p> <p> Import of the resource requires that the CloudFormation stack template matches the associated Service Catalog product provisioning artifact. </p> <note> <p> When you import an existing CloudFormation stack into a portfolio, constraints that are associated with the product aren't applied during the import process. The constraints are applied after you call <code>UpdateProvisionedProduct</code> for the provisioned product. </p> </note> <p> The user or role that performs this operation must have the <code>cloudformation:GetTemplate</code> and <code>cloudformation:DescribeStacks</code> IAM policy permissions. </p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct"
						}
					}
				},
				{
					"name": "List Accepted Portfolio Shares",
					"value": "List Accepted Portfolio Shares",
					"action": "List Accepted Portfolio Shares",
					"description": "Lists all imported portfolios for which account-to-account shares were accepted by this account. By specifying the <code>PortfolioShareType</code>, you can list portfolios for which organizational shares were accepted by this account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares"
						}
					}
				},
				{
					"name": "List Budgets For Resource",
					"value": "List Budgets For Resource",
					"action": "List Budgets For Resource",
					"description": "Lists all the budgets associated to the specified resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource"
						}
					}
				},
				{
					"name": "List Constraints For Portfolio",
					"value": "List Constraints For Portfolio",
					"action": "List Constraints For Portfolio",
					"description": "Lists the constraints for the specified portfolio and product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio"
						}
					}
				},
				{
					"name": "List Launch Paths",
					"value": "List Launch Paths",
					"action": "List Launch Paths",
					"description": "<p> Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. </p> <note> <p> When provisioning a product that's been added to a portfolio, you must grant your user, group, or role access to the portfolio. For more information, see <a href=\"https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html\">Granting users access</a> in the <i>Service Catalog User Guide</i>. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths"
						}
					}
				},
				{
					"name": "List Organization Portfolio Access",
					"value": "List Organization Portfolio Access",
					"action": "List Organization Portfolio Access",
					"description": "<p>Lists the organization nodes that have access to the specified portfolio. This API can only be called by the management account in the organization or by a delegated admin.</p> <p>If a delegated admin is de-registered, they can no longer perform this operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess"
						}
					}
				},
				{
					"name": "List Portfolio Access",
					"value": "List Portfolio Access",
					"action": "List Portfolio Access",
					"description": "<p>Lists the account IDs that have access to the specified portfolio.</p> <p>A delegated admin can list the accounts that have access to the shared portfolio. Note that if a delegated admin is de-registered, they can no longer perform this operation.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess"
						}
					}
				},
				{
					"name": "List Portfolios",
					"value": "List Portfolios",
					"action": "List Portfolios",
					"description": "Lists all portfolios in the catalog.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios"
						}
					}
				},
				{
					"name": "List Portfolios For Product",
					"value": "List Portfolios For Product",
					"action": "List Portfolios For Product",
					"description": "Lists all portfolios that the specified product is associated with.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct"
						}
					}
				},
				{
					"name": "List Principals For Portfolio",
					"value": "List Principals For Portfolio",
					"action": "List Principals For Portfolio",
					"description": "Lists all <code>PrincipalARN</code>s and corresponding <code>PrincipalType</code>s associated with the specified portfolio.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio"
						}
					}
				},
				{
					"name": "List Provisioned Product Plans",
					"value": "List Provisioned Product Plans",
					"action": "List Provisioned Product Plans",
					"description": "Lists the plans for the specified provisioned product or all plans to which the user has access.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans"
						}
					}
				},
				{
					"name": "List Provisioning Artifacts",
					"value": "List Provisioning Artifacts",
					"action": "List Provisioning Artifacts",
					"description": "Lists all provisioning artifacts (also known as versions) for the specified product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts"
						}
					}
				},
				{
					"name": "List Provisioning Artifacts For Service Action",
					"value": "List Provisioning Artifacts For Service Action",
					"action": "List Provisioning Artifacts For Service Action",
					"description": "Lists all provisioning artifacts (also known as versions) for the specified self-service action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction"
						}
					}
				},
				{
					"name": "List Record History",
					"value": "List Record History",
					"action": "List Record History",
					"description": "Lists the specified requests or all performed requests.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory"
						}
					}
				},
				{
					"name": "List Resources For Tag Option",
					"value": "List Resources For Tag Option",
					"action": "List Resources For Tag Option",
					"description": "Lists the resources associated with the specified TagOption.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption"
						}
					}
				},
				{
					"name": "List Service Actions",
					"value": "List Service Actions",
					"action": "List Service Actions",
					"description": "Lists all self-service actions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions"
						}
					}
				},
				{
					"name": "List Service Actions For Provisioning Artifact",
					"value": "List Service Actions For Provisioning Artifact",
					"action": "List Service Actions For Provisioning Artifact",
					"description": "Returns a paginated list of self-service actions associated with the specified Product ID and Provisioning Artifact ID.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact"
						}
					}
				},
				{
					"name": "List Stack Instances For Provisioned Product",
					"value": "List Stack Instances For Provisioned Product",
					"action": "List Stack Instances For Provisioned Product",
					"description": "Returns summary information about stack instances that are associated with the specified <code>CFN_STACKSET</code> type provisioned product. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct"
						}
					}
				},
				{
					"name": "List Tag Options",
					"value": "List Tag Options",
					"action": "List Tag Options",
					"description": "Lists the specified TagOptions or all TagOptions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions"
						}
					}
				},
				{
					"name": "Notify Provision Product Engine Workflow Result",
					"value": "Notify Provision Product Engine Workflow Result",
					"action": "Notify Provision Product Engine Workflow Result",
					"description": " Notifies the result of the provisioning engine execution. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult"
						}
					}
				},
				{
					"name": "Notify Terminate Provisioned Product Engine Workflow Result",
					"value": "Notify Terminate Provisioned Product Engine Workflow Result",
					"action": "Notify Terminate Provisioned Product Engine Workflow Result",
					"description": " Notifies the result of the terminate engine execution. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult"
						}
					}
				},
				{
					"name": "Notify Update Provisioned Product Engine Workflow Result",
					"value": "Notify Update Provisioned Product Engine Workflow Result",
					"action": "Notify Update Provisioned Product Engine Workflow Result",
					"description": " Notifies the result of the update engine execution. ",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult"
						}
					}
				},
				{
					"name": "Provision Product",
					"value": "Provision Product",
					"action": "Provision Product",
					"description": "<p> Provisions the specified product. </p> <p> A provisioned product is a resourced instance of a product. For example, provisioning a product that's based on an CloudFormation template launches an CloudFormation stack and its underlying resources. You can check the status of this request using <a>DescribeRecord</a>. </p> <p> If the request contains a tag key with an empty list of values, there's a tag conflict for that key. Don't include conflicted keys as tags, or this will cause the error \"Parameter validation failed: Missing required parameter in Tags[<i>N</i>]:<i>Value</i>\". </p> <note> <p> When provisioning a product that's been added to a portfolio, you must grant your user, group, or role access to the portfolio. For more information, see <a href=\"https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html\">Granting users access</a> in the <i>Service Catalog User Guide</i>. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct"
						}
					}
				},
				{
					"name": "Reject Portfolio Share",
					"value": "Reject Portfolio Share",
					"action": "Reject Portfolio Share",
					"description": "Rejects an offer to share the specified portfolio.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare"
						}
					}
				},
				{
					"name": "Scan Provisioned Products",
					"value": "Scan Provisioned Products",
					"action": "Scan Provisioned Products",
					"description": "<p>Lists the provisioned products that are available (not terminated).</p> <p>To use additional filtering, see <a>SearchProvisionedProducts</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts"
						}
					}
				},
				{
					"name": "Search Products",
					"value": "Search Products",
					"action": "Search Products",
					"description": "Gets information about the products to which the caller has access.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts"
						}
					}
				},
				{
					"name": "Search Products As Admin",
					"value": "Search Products As Admin",
					"action": "Search Products As Admin",
					"description": "Gets information about the products for the specified portfolio or all products.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin"
						}
					}
				},
				{
					"name": "Search Provisioned Products",
					"value": "Search Provisioned Products",
					"action": "Search Provisioned Products",
					"description": "Gets information about the provisioned products that meet the specified criteria.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts"
						}
					}
				},
				{
					"name": "Terminate Provisioned Product",
					"value": "Terminate Provisioned Product",
					"action": "Terminate Provisioned Product",
					"description": "<p>Terminates the specified provisioned product.</p> <p>This operation does not delete any records associated with the provisioned product.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct"
						}
					}
				},
				{
					"name": "Update Constraint",
					"value": "Update Constraint",
					"action": "Update Constraint",
					"description": "Updates the specified constraint.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint"
						}
					}
				},
				{
					"name": "Update Portfolio",
					"value": "Update Portfolio",
					"action": "Update Portfolio",
					"description": "<p>Updates the specified portfolio.</p> <p>You cannot update a product that was shared with you.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio"
						}
					}
				},
				{
					"name": "Update Portfolio Share",
					"value": "Update Portfolio Share",
					"action": "Update Portfolio Share",
					"description": "<p>Updates the specified portfolio share. You can use this API to enable or disable <code>TagOptions</code> sharing or Principal sharing for an existing portfolio share. </p> <p>The portfolio share cannot be updated if the <code>CreatePortfolioShare</code> operation is <code>IN_PROGRESS</code>, as the share is not available to recipient entities. In this case, you must wait for the portfolio share to be COMPLETED.</p> <p>You must provide the <code>accountId</code> or organization node in the input, but not both.</p> <p>If the portfolio is shared to both an external account and an organization node, and both shares need to be updated, you must invoke <code>UpdatePortfolioShare</code> separately for each share type. </p> <p>This API cannot be used for removing the portfolio share. You must use <code>DeletePortfolioShare</code> API for that action. </p> <note> <p>When you associate a principal with portfolio, a potential privilege escalation path may occur when that portfolio is then shared with other accounts. For a user in a recipient account who is <i>not</i> an Service Catalog Admin, but still has the ability to create Principals (Users/Groups/Roles), that user could create a role that matches a principal name association for the portfolio. Although this user may not know which principal names are associated through Service Catalog, they may be able to guess the user. If this potential escalation path is a concern, then Service Catalog recommends using <code>PrincipalType</code> as <code>IAM</code>. With this configuration, the <code>PrincipalARN</code> must already exist in the recipient account before it can be associated. </p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare"
						}
					}
				},
				{
					"name": "Update Product",
					"value": "Update Product",
					"action": "Update Product",
					"description": "Updates the specified product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct"
						}
					}
				},
				{
					"name": "Update Provisioned Product",
					"value": "Update Provisioned Product",
					"action": "Update Provisioned Product",
					"description": "<p>Requests updates to the configuration of the specified provisioned product.</p> <p>If there are tags associated with the object, they cannot be updated or added. Depending on the specific updates requested, this operation can update with no interruption, with some interruption, or replace the provisioned product entirely.</p> <p>You can check the status of this request using <a>DescribeRecord</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct"
						}
					}
				},
				{
					"name": "Update Provisioned Product Properties",
					"value": "Update Provisioned Product Properties",
					"action": "Update Provisioned Product Properties",
					"description": "Requests updates to the properties of the specified provisioned product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties"
						}
					}
				},
				{
					"name": "Update Provisioning Artifact",
					"value": "Update Provisioning Artifact",
					"action": "Update Provisioning Artifact",
					"description": "<p>Updates the specified provisioning artifact (also known as a version) for the specified product.</p> <p>You cannot update a provisioning artifact for a product that was shared with you.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact"
						}
					}
				},
				{
					"name": "Update Service Action",
					"value": "Update Service Action",
					"action": "Update Service Action",
					"description": "Updates a self-service action.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction"
						}
					}
				},
				{
					"name": "Update Tag Option",
					"value": "Update Tag Option",
					"action": "Update Tag Option",
					"description": "Updates the specified TagOption.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.AcceptPortfolioShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.AcceptPortfolioShare",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Accept Portfolio Share",
					"value": "AWS242ServiceCatalogService.AcceptPortfolioShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Portfolio Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Portfolio Share Type",
			"name": "PortfolioShareType",
			"type": "options",
			"default": "IMPORTED",
			"description": "<p>The type of shared portfolios to accept. The default is to accept imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Accept portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Accept imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog accept-portfolio-share --portfolio-id \"port-2qwzkwxt3y5fk\" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>",
			"options": [
				{
					"name": "IMPORTED",
					"value": "IMPORTED"
				},
				{
					"name": "AWS SERVICECATALOG",
					"value": "AWS_SERVICECATALOG"
				},
				{
					"name": "AWS ORGANIZATIONS",
					"value": "AWS_ORGANIZATIONS"
				}
			],
			"routing": {
				"send": {
					"property": "PortfolioShareType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Accept Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.AssociateBudgetWithResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Budget With Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.AssociateBudgetWithResource",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Associate Budget With Resource",
					"value": "AWS242ServiceCatalogService.AssociateBudgetWithResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Budget With Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Budget Name",
			"name": "BudgetName",
			"type": "string",
			"default": "",
			"description": "The name of the budget you want to associate.",
			"routing": {
				"send": {
					"property": "BudgetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Budget With Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": " The resource identifier. Either a portfolio-id or a product-id.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Budget With Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Budget With Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Associate Principal With Portfolio",
					"value": "AWS242ServiceCatalogService.AssociatePrincipalWithPortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Principal ARN",
			"name": "PrincipalARN",
			"type": "string",
			"default": "",
			"description": "<p>The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>. </p> <p>You can associate multiple <code>IAM</code> patterns even if the account has no principal with that name. This is useful in Principal Name Sharing if you want to share a principal without creating it in the account that owns the portfolio. </p>",
			"routing": {
				"send": {
					"property": "PrincipalARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Principal Type",
			"name": "PrincipalType",
			"type": "options",
			"default": "IAM",
			"description": "The principal type. The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use an ARN with no <code>accountID</code>. ",
			"options": [
				{
					"name": "IAM",
					"value": "IAM"
				},
				{
					"name": "IAM PATTERN",
					"value": "IAM_PATTERN"
				}
			],
			"routing": {
				"send": {
					"property": "PrincipalType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Principal With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.AssociateProductWithPortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.AssociateProductWithPortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Associate Product With Portfolio",
					"value": "AWS242ServiceCatalogService.AssociateProductWithPortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Source Portfolio ID",
			"name": "SourcePortfolioId",
			"type": "string",
			"default": "",
			"description": "The identifier of the source portfolio.",
			"routing": {
				"send": {
					"property": "SourcePortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Product With Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Associate Service Action With Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.AssociateServiceActionWithProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action ID",
			"name": "ServiceActionId",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.",
			"routing": {
				"send": {
					"property": "ServiceActionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Tag Option With Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.AssociateTagOptionWithResource",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Associate Tag Option With Resource",
					"value": "AWS242ServiceCatalogService.AssociateTagOptionWithResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Tag Option With Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource identifier.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Tag Option With Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Option ID",
			"name": "TagOptionId",
			"type": "string",
			"default": "",
			"description": "The TagOption identifier.",
			"routing": {
				"send": {
					"property": "TagOptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Tag Option With Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Tag Option With Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Batch Associate Service Action With Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.BatchAssociateServiceActionWithProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action Associations",
			"name": "ServiceActionAssociations",
			"type": "json",
			"default": "[\n  {\n    \"ProductId\": {},\n    \"ProvisioningArtifactId\": {}\n  }\n]",
			"description": "One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.",
			"routing": {
				"send": {
					"property": "ServiceActionAssociations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Associate Service Action With Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Batch Disassociate Service Action From Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.BatchDisassociateServiceActionFromProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action Associations",
			"name": "ServiceActionAssociations",
			"type": "json",
			"default": "[\n  {\n    \"ProductId\": {},\n    \"ProvisioningArtifactId\": {}\n  }\n]",
			"description": "One or more associations, each consisting of the Action ID, the Product ID, and the Provisioning Artifact ID.",
			"routing": {
				"send": {
					"property": "ServiceActionAssociations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CopyProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CopyProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Copy Product",
					"value": "AWS242ServiceCatalogService.CopyProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Source Product Arn",
			"name": "SourceProductArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the source product.",
			"routing": {
				"send": {
					"property": "SourceProductArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "Target Product ID",
			"name": "TargetProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the target product. By default, a new product is created.",
			"routing": {
				"send": {
					"property": "TargetProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "Target Product Name",
			"name": "TargetProductName",
			"type": "string",
			"default": "",
			"description": "A name for the target product. The default is the name of the source product.",
			"routing": {
				"send": {
					"property": "TargetProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "Source Provisioning Artifact Identifiers",
			"name": "SourceProvisioningArtifactIdentifiers",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The identifiers of the provisioning artifacts (also known as versions) of the product to copy. By default, all provisioning artifacts are copied.",
			"routing": {
				"send": {
					"property": "SourceProvisioningArtifactIdentifiers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "Copy Options",
			"name": "CopyOptions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The copy options. If the value is <code>CopyTags</code>, the tags from the source product are copied to the target product.",
			"routing": {
				"send": {
					"property": "CopyOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": " A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request. ",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Copy Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreateConstraint",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Constraint",
					"value": "AWS242ServiceCatalogService.CreateConstraint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "string",
			"default": "",
			"description": "<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can't use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{\"RoleArn\" : \"arn:aws:iam::123456789012:role/LaunchRole\"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{\"LocalRoleName\": \"SCBasicLaunchRole\"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{\"NotificationArns\" : [\"arn:aws:sns:us-east-1:123456789012:Topic\"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{\"Version\":\"2.0\",\"Properties\":{\"TagUpdateOnProvisionedProduct\":\"String\"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{\"Version\": \"String\", \"Properties\": {\"AccountList\": [ \"String\" ], \"RegionList\": [ \"String\" ], \"AdminRole\": \"String\", \"ExecutionRole\": \"String\"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href=\"http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html\">Template Constraint Rules</a>.</p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "string",
			"default": "",
			"description": "<p>The type of constraint.</p> <ul> <li> <p> <code>LAUNCH</code> </p> </li> <li> <p> <code>NOTIFICATION</code> </p> </li> <li> <p> <code>RESOURCE_UPDATE</code> </p> </li> <li> <p> <code>STACKSET</code> </p> </li> <li> <p> <code>TEMPLATE</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the constraint.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Constraint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreatePortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Portfolio",
					"value": "AWS242ServiceCatalogService.CreatePortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "DisplayName",
			"type": "string",
			"default": "",
			"description": "The name to use for display purposes.",
			"routing": {
				"send": {
					"property": "DisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the portfolio.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provider Name",
			"name": "ProviderName",
			"type": "string",
			"default": "",
			"description": "The name of the portfolio provider.",
			"routing": {
				"send": {
					"property": "ProviderName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "One or more tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolioShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreatePortfolioShare",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Portfolio Share",
					"value": "AWS242ServiceCatalogService.CreatePortfolioShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "AccountId",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services account ID. For example, <code>123456789012</code>.",
			"routing": {
				"send": {
					"property": "AccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Organization Node",
			"name": "OrganizationNode",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The organization node to whom you are going to share. When you pass <code>OrganizationNode</code>, it creates <code>PortfolioShare</code> for all of the Amazon Web Services accounts that are associated to the <code>OrganizationNode</code>. The output returns a <code>PortfolioShareToken</code>, which enables the administrator to monitor the status of the <code>PortfolioShare</code> creation process.",
			"routing": {
				"send": {
					"property": "OrganizationNode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Share Tag Options",
			"name": "ShareTagOptions",
			"type": "boolean",
			"default": true,
			"description": "Enables or disables <code>TagOptions </code> sharing when creating the portfolio share. If this flag is not provided, TagOptions sharing is disabled.",
			"routing": {
				"send": {
					"property": "ShareTagOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Share Principals",
			"name": "SharePrincipals",
			"type": "boolean",
			"default": true,
			"description": "<p>Enables or disables <code>Principal</code> sharing when creating the portfolio share. If this flag is not provided, principal sharing is disabled. </p> <p>When you enable Principal Name Sharing for a portfolio share, the share recipient account end users with a principal that matches any of the associated IAM patterns can provision products from the portfolio. Once shared, the share recipient can view associations of <code>PrincipalType</code>: <code>IAM_PATTERN</code> on their portfolio. You can create the principals in the recipient account before or after creating the share. </p>",
			"routing": {
				"send": {
					"property": "SharePrincipals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreateProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreateProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Product",
					"value": "AWS242ServiceCatalogService.CreateProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the product.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Owner",
			"name": "Owner",
			"type": "string",
			"default": "",
			"description": "The owner of the product.",
			"routing": {
				"send": {
					"property": "Owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the product.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Distributor",
			"name": "Distributor",
			"type": "string",
			"default": "",
			"description": "The distributor of the product.",
			"routing": {
				"send": {
					"property": "Distributor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Support Description",
			"name": "SupportDescription",
			"type": "string",
			"default": "",
			"description": "The support information about the product.",
			"routing": {
				"send": {
					"property": "SupportDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Support Email",
			"name": "SupportEmail",
			"type": "string",
			"default": "",
			"description": "The contact email for product support.",
			"routing": {
				"send": {
					"property": "SupportEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Support URL",
			"name": "SupportUrl",
			"type": "string",
			"default": "",
			"description": "<p>The contact URL for product support.</p> <p> <code>^https?:\\/\\// </code>/ is the pattern used to validate SupportUrl.</p>",
			"routing": {
				"send": {
					"property": "SupportUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product Type",
			"name": "ProductType",
			"type": "options",
			"default": "CLOUD_FORMATION_TEMPLATE",
			"description": "The type of product.",
			"options": [
				{
					"name": "CLOUD FORMATION TEMPLATE",
					"value": "CLOUD_FORMATION_TEMPLATE"
				},
				{
					"name": "MARKETPLACE",
					"value": "MARKETPLACE"
				},
				{
					"name": "TERRAFORM OPEN SOURCE",
					"value": "TERRAFORM_OPEN_SOURCE"
				}
			],
			"routing": {
				"send": {
					"property": "ProductType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "One or more tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact Parameters",
			"name": "ProvisioningArtifactParameters",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"Info\": {},\n  \"Type\": {},\n  \"DisableTemplateValidation\": {}\n}",
			"description": "The configuration of the provisioning artifact. ",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Source Connection",
			"name": "SourceConnection",
			"type": "json",
			"default": "{\n  \"ConnectionParameters\": {}\n}",
			"description": "<p>Specifies connection details for the created product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SourceConnection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisionedProductPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreateProvisionedProductPlan",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Provisioned Product Plan",
					"value": "AWS242ServiceCatalogService.CreateProvisionedProductPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Plan Name",
			"name": "PlanName",
			"type": "string",
			"default": "",
			"description": "The name of the plan.",
			"routing": {
				"send": {
					"property": "PlanName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Plan Type",
			"name": "PlanType",
			"type": "options",
			"default": "CLOUDFORMATION",
			"description": "The plan type.",
			"options": [
				{
					"name": "CLOUDFORMATION",
					"value": "CLOUDFORMATION"
				}
			],
			"routing": {
				"send": {
					"property": "PlanType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Notification Arns",
			"name": "NotificationArns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.",
			"routing": {
				"send": {
					"property": "NotificationArns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Path ID",
			"name": "PathId",
			"type": "string",
			"default": "",
			"description": "The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>.",
			"routing": {
				"send": {
					"property": "PathId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product Name",
			"name": "ProvisionedProductName",
			"type": "string",
			"default": "",
			"description": "A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.",
			"routing": {
				"send": {
					"property": "ProvisionedProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Parameters",
			"name": "ProvisioningParameters",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"UsePreviousValue\": {}\n  }\n]",
			"description": "Parameters specified by the administrator that are required for provisioning the product.",
			"routing": {
				"send": {
					"property": "ProvisioningParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "<p>One or more tags.</p> <p>If the plan is for an existing provisioned product, the product must have a <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.</p>",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreateProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreateProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.CreateProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "json",
			"default": "{\n  \"Description\": {},\n  \"Info\": {},\n  \"Type\": {},\n  \"DisableTemplateValidation\": {}\n}",
			"description": "The configuration for the provisioning artifact.",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreateServiceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreateServiceAction",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Service Action",
					"value": "AWS242ServiceCatalogService.CreateServiceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The self-service action name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Definition Type",
			"name": "DefinitionType",
			"type": "options",
			"default": "SSM_AUTOMATION",
			"description": "The service action definition type. For example, <code>SSM_AUTOMATION</code>.",
			"options": [
				{
					"name": "SSM AUTOMATION",
					"value": "SSM_AUTOMATION"
				}
			],
			"routing": {
				"send": {
					"property": "DefinitionType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Definition",
			"name": "Definition",
			"type": "json",
			"default": "{}",
			"description": "<p>The self-service action definition. Can be one of the following:</p> <dl> <dt>Name</dt> <dd> <p>The name of the Amazon Web Services Systems Manager document (SSM document). For example, <code>AWS-RestartEC2Instance</code>.</p> <p>If you are using a shared SSM document, you must provide the ARN instead of the name.</p> </dd> <dt>Version</dt> <dd> <p>The Amazon Web Services Systems Manager automation document version. For example, <code>\"Version\": \"1\"</code> </p> </dd> <dt>AssumeRole</dt> <dd> <p>The Amazon Resource Name (ARN) of the role that performs the self-service actions on your behalf. For example, <code>\"AssumeRole\": \"arn:aws:iam::12345678910:role/ActionRole\"</code>.</p> <p>To reuse the provisioned product launch role, set to <code>\"AssumeRole\": \"LAUNCH_ROLE\"</code>.</p> </dd> <dt>Parameters</dt> <dd> <p>The list of parameters in JSON format.</p> <p>For example: <code>[{\\\"Name\\\":\\\"InstanceId\\\",\\\"Type\\\":\\\"TARGET\\\"}]</code> or <code>[{\\\"Name\\\":\\\"InstanceId\\\",\\\"Type\\\":\\\"TEXT_VALUE\\\"}]</code>.</p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "Definition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The self-service action description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Service Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.CreateTagOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tag Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.CreateTagOption",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Create Tag Option",
					"value": "AWS242ServiceCatalogService.CreateTagOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tag Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Key",
			"name": "Key",
			"type": "string",
			"default": "",
			"description": "The TagOption key.",
			"routing": {
				"send": {
					"property": "Key",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tag Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Value",
			"name": "Value",
			"type": "string",
			"default": "",
			"description": "The TagOption value.",
			"routing": {
				"send": {
					"property": "Value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Tag Option"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Constraint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeleteConstraint",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Constraint",
					"value": "AWS242ServiceCatalogService.DeleteConstraint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Constraint"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The identifier of the constraint.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Constraint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Constraint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeletePortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Portfolio",
					"value": "AWS242ServiceCatalogService.DeletePortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeletePortfolioShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeletePortfolioShare",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Portfolio Share",
					"value": "AWS242ServiceCatalogService.DeletePortfolioShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "AccountId",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services account ID.",
			"routing": {
				"send": {
					"property": "AccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Organization Node",
			"name": "OrganizationNode",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The organization node to whom you are going to stop sharing.",
			"routing": {
				"send": {
					"property": "OrganizationNode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeleteProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeleteProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Product",
					"value": "AWS242ServiceCatalogService.DeleteProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisionedProductPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeleteProvisionedProductPlan",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Provisioned Product Plan",
					"value": "AWS242ServiceCatalogService.DeleteProvisionedProductPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Plan ID",
			"name": "PlanId",
			"type": "string",
			"default": "",
			"description": "The plan identifier.",
			"routing": {
				"send": {
					"property": "PlanId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Ignore Errors",
			"name": "IgnoreErrors",
			"type": "boolean",
			"default": true,
			"description": "If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.",
			"routing": {
				"send": {
					"property": "IgnoreErrors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeleteProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeleteProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.DeleteProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeleteServiceAction",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Service Action",
					"value": "AWS242ServiceCatalogService.DeleteServiceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Action"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Service Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DeleteTagOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tag Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DeleteTagOption",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Delete Tag Option",
					"value": "AWS242ServiceCatalogService.DeleteTagOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tag Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The TagOption identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Tag Option"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Constraint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeConstraint",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Constraint",
					"value": "AWS242ServiceCatalogService.DescribeConstraint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Constraint"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The identifier of the constraint.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Constraint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Constraint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Copy Product Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeCopyProductStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Copy Product Status",
					"value": "AWS242ServiceCatalogService.DescribeCopyProductStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Copy Product Status"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Copy Product Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Copy Product Token",
			"name": "CopyProductToken",
			"type": "string",
			"default": "",
			"description": "The token for the copy product operation. This token is returned by <a>CopyProduct</a>.",
			"routing": {
				"send": {
					"property": "CopyProductToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Copy Product Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Copy Product Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribePortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Portfolio",
					"value": "AWS242ServiceCatalogService.DescribePortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShareStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Share Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribePortfolioShareStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Portfolio Share Status",
					"value": "AWS242ServiceCatalogService.DescribePortfolioShareStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Share Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio Share Token",
			"name": "PortfolioShareToken",
			"type": "string",
			"default": "",
			"description": "The token for the portfolio share operation. This token is returned either by CreatePortfolioShare or by DeletePortfolioShare.",
			"routing": {
				"send": {
					"property": "PortfolioShareToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Share Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Share Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribePortfolioShares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribePortfolioShares",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Portfolio Shares",
					"value": "AWS242ServiceCatalogService.DescribePortfolioShares"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the portfolio for which shares will be retrieved.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "ACCOUNT",
			"description": "<p>The type of portfolio share to summarize. This field acts as a filter on the type of portfolio share, which can be one of the following:</p> <p>1. <code>ACCOUNT</code> - Represents an external account to account share.</p> <p>2. <code>ORGANIZATION</code> - Represents a share to an organization. This share is available to every account in the organization.</p> <p>3. <code>ORGANIZATIONAL_UNIT</code> - Represents a share to an organizational unit.</p> <p>4. <code>ORGANIZATION_MEMBER_ACCOUNT</code> - Represents a share to an account in the organization.</p>",
			"options": [
				{
					"name": "ACCOUNT",
					"value": "ACCOUNT"
				},
				{
					"name": "ORGANIZATION",
					"value": "ORGANIZATION"
				},
				{
					"name": "ORGANIZATIONAL UNIT",
					"value": "ORGANIZATIONAL_UNIT"
				},
				{
					"name": "ORGANIZATION MEMBER ACCOUNT",
					"value": "ORGANIZATION_MEMBER_ACCOUNT"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Product",
					"value": "AWS242ServiceCatalogService.DescribeProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The product name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductAsAdmin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProductAsAdmin",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Product As Admin",
					"value": "AWS242ServiceCatalogService.DescribeProductAsAdmin"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The product name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "Source Portfolio ID",
			"name": "SourcePortfolioId",
			"type": "string",
			"default": "",
			"description": "<p>The unique identifier of the shared portfolio that the specified product is associated with.</p> <p>You can provide this parameter to retrieve the shared TagOptions associated with the product. If this parameter is provided and if TagOptions sharing is enabled in the portfolio share, the API returns both local and shared TagOptions associated with the product. Otherwise only local TagOptions will be returned. </p>",
			"routing": {
				"send": {
					"property": "SourcePortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product As Admin"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProductView",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product View"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProductView",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Product View",
					"value": "AWS242ServiceCatalogService.DescribeProductView"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product View"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product View"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The product view identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product View"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Product View"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProvisionedProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Provisioned Product",
					"value": "AWS242ServiceCatalogService.DescribeProvisionedProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "<p>The provisioned product identifier. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "<p>The name of the provisioned product. You must provide the name or ID, but not both.</p> <p>If you do not provide a name or ID, or you provide both name and ID, an <code>InvalidParametersException</code> will occur.</p>",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisionedProductPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProvisionedProductPlan",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Provisioned Product Plan",
					"value": "AWS242ServiceCatalogService.DescribeProvisionedProductPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Plan ID",
			"name": "PlanId",
			"type": "string",
			"default": "",
			"description": "The plan identifier.",
			"routing": {
				"send": {
					"property": "PlanId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.DescribeProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact Name",
			"name": "ProvisioningArtifactName",
			"type": "string",
			"default": "",
			"description": "The provisioning artifact name.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Product Name",
			"name": "ProductName",
			"type": "string",
			"default": "",
			"description": "The product name.",
			"routing": {
				"send": {
					"property": "ProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Verbose",
			"name": "Verbose",
			"type": "boolean",
			"default": true,
			"description": "Indicates whether a verbose level of detail is enabled.",
			"routing": {
				"send": {
					"property": "Verbose",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeProvisioningParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeProvisioningParameters",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Provisioning Parameters",
					"value": "AWS242ServiceCatalogService.DescribeProvisioningParameters"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier. You must provide the product name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Product Name",
			"name": "ProductName",
			"type": "string",
			"default": "",
			"description": "The name of the product. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact Name",
			"name": "ProvisioningArtifactName",
			"type": "string",
			"default": "",
			"description": "The name of the provisioning artifact. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Path ID",
			"name": "PathId",
			"type": "string",
			"default": "",
			"description": "The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "PathId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Path Name",
			"name": "PathName",
			"type": "string",
			"default": "",
			"description": "The name of the path. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "PathName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Provisioning Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeRecord",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeRecord",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Record",
					"value": "AWS242ServiceCatalogService.DescribeRecord"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The record identifier of the provisioned product. This identifier is returned by the request operation.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Record"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeServiceAction",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Service Action",
					"value": "AWS242ServiceCatalogService.DescribeServiceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action Execution Parameters"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Service Action Execution Parameters",
					"value": "AWS242ServiceCatalogService.DescribeServiceActionExecutionParameters"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action Execution Parameters"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action Execution Parameters"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action ID",
			"name": "ServiceActionId",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier.",
			"routing": {
				"send": {
					"property": "ServiceActionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action Execution Parameters"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action Execution Parameters"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Service Action Execution Parameters"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DescribeTagOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tag Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DescribeTagOption",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Describe Tag Option",
					"value": "AWS242ServiceCatalogService.DescribeTagOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tag Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The TagOption identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Tag Option"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DisableAWSOrganizationsAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable AWS Organizations Access"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DisableAWSOrganizationsAccess",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Disable AWS Organizations Access",
					"value": "AWS242ServiceCatalogService.DisableAWSOrganizationsAccess"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable AWS Organizations Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disable AWS Organizations Access"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Budget From Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DisassociateBudgetFromResource",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Disassociate Budget From Resource",
					"value": "AWS242ServiceCatalogService.DisassociateBudgetFromResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Budget From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Budget Name",
			"name": "BudgetName",
			"type": "string",
			"default": "",
			"description": "The name of the budget you want to disassociate.",
			"routing": {
				"send": {
					"property": "BudgetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Budget From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource identifier you want to disassociate from. Either a portfolio-id or a product-id.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Budget From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Budget From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Disassociate Principal From Portfolio",
					"value": "AWS242ServiceCatalogService.DisassociatePrincipalFromPortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Principal ARN",
			"name": "PrincipalARN",
			"type": "string",
			"default": "",
			"description": "The ARN of the principal (user, role, or group). This field allows an ARN with no <code>accountID</code> if <code>PrincipalType</code> is <code>IAM_PATTERN</code>.",
			"routing": {
				"send": {
					"property": "PrincipalARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Principal Type",
			"name": "PrincipalType",
			"type": "options",
			"default": "IAM",
			"description": "The supported value is <code>IAM</code> if you use a fully defined ARN, or <code>IAM_PATTERN</code> if you use no <code>accountID</code>. ",
			"options": [
				{
					"name": "IAM",
					"value": "IAM"
				},
				{
					"name": "IAM PATTERN",
					"value": "IAM_PATTERN"
				}
			],
			"routing": {
				"send": {
					"property": "PrincipalType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Principal From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DisassociateProductFromPortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Product From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DisassociateProductFromPortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Disassociate Product From Portfolio",
					"value": "AWS242ServiceCatalogService.DisassociateProductFromPortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Product From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Product From Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Product From Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Product From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Product From Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Disassociate Service Action From Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.DisassociateServiceActionFromProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action ID",
			"name": "ServiceActionId",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.",
			"routing": {
				"send": {
					"property": "ServiceActionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Service Action From Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Tag Option From Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.DisassociateTagOptionFromResource",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Disassociate Tag Option From Resource",
					"value": "AWS242ServiceCatalogService.DisassociateTagOptionFromResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Tag Option From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource identifier.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Tag Option From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Option ID",
			"name": "TagOptionId",
			"type": "string",
			"default": "",
			"description": "The TagOption identifier.",
			"routing": {
				"send": {
					"property": "TagOptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Tag Option From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Tag Option From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.EnableAWSOrganizationsAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable AWS Organizations Access"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.EnableAWSOrganizationsAccess",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Enable AWS Organizations Access",
					"value": "AWS242ServiceCatalogService.EnableAWSOrganizationsAccess"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable AWS Organizations Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Enable AWS Organizations Access"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductPlan",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ExecuteProvisionedProductPlan",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Execute Provisioned Product Plan",
					"value": "AWS242ServiceCatalogService.ExecuteProvisionedProductPlan"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Plan ID",
			"name": "PlanId",
			"type": "string",
			"default": "",
			"description": "The plan identifier.",
			"routing": {
				"send": {
					"property": "PlanId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Plan"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Plan"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Execute Provisioned Product Service Action",
					"value": "AWS242ServiceCatalogService.ExecuteProvisionedProductServiceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action ID",
			"name": "ServiceActionId",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.",
			"routing": {
				"send": {
					"property": "ServiceActionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Execute Token",
			"name": "ExecuteToken",
			"type": "string",
			"default": "",
			"description": "An idempotency token that uniquely identifies the execute request.",
			"routing": {
				"send": {
					"property": "ExecuteToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "json",
			"default": "{}",
			"description": "A map of all self-service action parameters and their values. If a provided parameter is of a special type, such as <code>TARGET</code>, the provided value will override the default value generated by Service Catalog. If the parameters field is not provided, no additional parameters are passed and default values will be used for any special parameters such as <code>TARGET</code>.",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Execute Provisioned Product Service Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Organizations Access Status"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Get AWS Organizations Access Status",
					"value": "AWS242ServiceCatalogService.GetAWSOrganizationsAccessStatus"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Organizations Access Status"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get AWS Organizations Access Status"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.GetProvisionedProductOutputs",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Get Provisioned Product Outputs",
					"value": "AWS242ServiceCatalogService.GetProvisionedProductOutputs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product that you want the outputs from.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Provisioned Product Name",
			"name": "ProvisionedProductName",
			"type": "string",
			"default": "",
			"description": "The name of the provisioned product that you want the outputs from.",
			"routing": {
				"send": {
					"property": "ProvisionedProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Output Keys",
			"name": "OutputKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The list of keys that the API should return with their values. If none are provided, the API will return all outputs of the provisioned product.",
			"routing": {
				"send": {
					"property": "OutputKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Provisioned Product Outputs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ImportAsProvisionedProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ImportAsProvisionedProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Import As Provisioned Product",
					"value": "AWS242ServiceCatalogService.ImportAsProvisionedProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product Name",
			"name": "ProvisionedProductName",
			"type": "string",
			"default": "",
			"description": "The user-friendly name of the provisioned product. The value must be unique for the Amazon Web Services account. The name cannot be updated after the product is provisioned. ",
			"routing": {
				"send": {
					"property": "ProvisionedProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Physical ID",
			"name": "PhysicalId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the resource to be imported. It only currently supports CloudFormation stack IDs.",
			"routing": {
				"send": {
					"property": "PhysicalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "A unique identifier that you provide to ensure idempotency. If multiple requests differ only by the idempotency token, the same response is returned for each repeated request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import As Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListAcceptedPortfolioShares",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListAcceptedPortfolioShares",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Accepted Portfolio Shares",
					"value": "AWS242ServiceCatalogService.ListAcceptedPortfolioShares"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Portfolio Share Type",
			"name": "PortfolioShareType",
			"type": "options",
			"default": "IMPORTED",
			"description": "<p>The type of shared portfolios to list. The default is to list imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - List portfolios accepted and shared via organizational sharing by the management account or delegated administrator of your organization.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Deprecated type.</p> </li> <li> <p> <code>IMPORTED</code> - List imported portfolios that have been accepted and shared through account-to-account sharing.</p> </li> </ul>",
			"options": [
				{
					"name": "IMPORTED",
					"value": "IMPORTED"
				},
				{
					"name": "AWS SERVICECATALOG",
					"value": "AWS_SERVICECATALOG"
				},
				{
					"name": "AWS ORGANIZATIONS",
					"value": "AWS_ORGANIZATIONS"
				}
			],
			"routing": {
				"send": {
					"property": "PortfolioShareType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Accepted Portfolio Shares"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListBudgetsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListBudgetsForResource",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Budgets For Resource",
					"value": "AWS242ServiceCatalogService.ListBudgetsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource identifier.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Budgets For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListConstraintsForPortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListConstraintsForPortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Constraints For Portfolio",
					"value": "AWS242ServiceCatalogService.ListConstraintsForPortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Constraints For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListLaunchPaths",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Launch Paths",
					"value": "AWS242ServiceCatalogService.ListLaunchPaths"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Launch Paths"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListOrganizationPortfolioAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListOrganizationPortfolioAccess",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Organization Portfolio Access",
					"value": "AWS242ServiceCatalogService.ListOrganizationPortfolioAccess"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier. For example, <code>port-2abcdext3y5fk</code>.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization Node Type",
			"name": "OrganizationNodeType",
			"type": "options",
			"default": "ORGANIZATION",
			"description": "<p>The organization node type that will be returned in the output.</p> <ul> <li> <p> <code>ORGANIZATION</code> - Organization that has access to the portfolio. </p> </li> <li> <p> <code>ORGANIZATIONAL_UNIT</code> - Organizational unit that has access to the portfolio within your organization.</p> </li> <li> <p> <code>ACCOUNT</code> - Account that has access to the portfolio within your organization.</p> </li> </ul>",
			"options": [
				{
					"name": "ORGANIZATION",
					"value": "ORGANIZATION"
				},
				{
					"name": "ORGANIZATIONAL UNIT",
					"value": "ORGANIZATIONAL_UNIT"
				},
				{
					"name": "ACCOUNT",
					"value": "ACCOUNT"
				}
			],
			"routing": {
				"send": {
					"property": "OrganizationNodeType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organization Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListPortfolioAccess",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Portfolio Access",
					"value": "AWS242ServiceCatalogService.ListPortfolioAccess"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Organization Parent ID",
			"name": "OrganizationParentId",
			"type": "string",
			"default": "",
			"description": "The ID of an organization node the portfolio is shared with. All children of this node with an inherited portfolio share will be returned.",
			"routing": {
				"send": {
					"property": "OrganizationParentId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolio Access"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolios",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListPortfolios",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Portfolios",
					"value": "AWS242ServiceCatalogService.ListPortfolios"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListPortfoliosForProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListPortfoliosForProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Portfolios For Product",
					"value": "AWS242ServiceCatalogService.ListPortfoliosForProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Portfolios For Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListPrincipalsForPortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListPrincipalsForPortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Principals For Portfolio",
					"value": "AWS242ServiceCatalogService.ListPrincipalsForPortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Principals For Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListProvisionedProductPlans",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListProvisionedProductPlans",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Provisioned Product Plans",
					"value": "AWS242ServiceCatalogService.ListProvisionedProductPlans"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "Provision Product ID",
			"name": "ProvisionProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProvisionProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "Access Level Filter",
			"name": "AccessLevelFilter",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The access level to use to obtain results. The default is <code>User</code>.",
			"routing": {
				"send": {
					"property": "AccessLevelFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioned Product Plans"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifacts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListProvisioningArtifacts",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Provisioning Artifacts",
					"value": "AWS242ServiceCatalogService.ListProvisioningArtifacts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Provisioning Artifacts For Service Action",
					"value": "AWS242ServiceCatalogService.ListProvisioningArtifactsForServiceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Action ID",
			"name": "ServiceActionId",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier. For example, <code>act-fs7abcd89wxyz</code>.",
			"routing": {
				"send": {
					"property": "ServiceActionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Provisioning Artifacts For Service Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListRecordHistory",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListRecordHistory",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Record History",
					"value": "AWS242ServiceCatalogService.ListRecordHistory"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "Access Level Filter",
			"name": "AccessLevelFilter",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The access level to use to obtain results. The default is <code>User</code>.",
			"routing": {
				"send": {
					"property": "AccessLevelFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "Search Filter",
			"name": "SearchFilter",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The search filter to scope the results.",
			"routing": {
				"send": {
					"property": "SearchFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Record History"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListResourcesForTagOption",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Resources For Tag Option",
					"value": "AWS242ServiceCatalogService.ListResourcesForTagOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Option ID",
			"name": "TagOptionId",
			"type": "string",
			"default": "",
			"description": "The TagOption identifier.",
			"routing": {
				"send": {
					"property": "TagOptionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Resource Type",
			"name": "ResourceType",
			"type": "string",
			"default": "",
			"description": "<p>The resource type.</p> <ul> <li> <p> <code>Portfolio</code> </p> </li> <li> <p> <code>Product</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "ResourceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources For Tag Option"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListServiceActions",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Service Actions",
					"value": "AWS242ServiceCatalogService.ListServiceActions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Service Actions For Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.ListServiceActionsForProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier. For example, <code>prod-abcdzk7xy33qa</code>.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact. For example, <code>pa-4abcdjnxjj6ne</code>.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Service Actions For Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Stack Instances For Provisioned Product",
					"value": "AWS242ServiceCatalogService.ListStackInstancesForProvisionedProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Stack Instances For Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ListTagOptions",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service List Tag Options",
					"value": "AWS242ServiceCatalogService.ListTagOptions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{\n  \"Value\": {},\n  \"Active\": {}\n}",
			"description": "The search filters. If no search filters are specified, the output includes all TagOptions.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tag Options"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Notify Provision Product Engine Workflow Result",
					"value": "AWS242ServiceCatalogService.NotifyProvisionProductEngineWorkflowResult"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflow Token",
			"name": "WorkflowToken",
			"type": "string",
			"default": "",
			"description": " The encrypted contents of the provisioning engine execution payload that Service Catalog sends after the Terraform product provisioning workflow starts. ",
			"routing": {
				"send": {
					"property": "WorkflowToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Record ID",
			"name": "RecordId",
			"type": "string",
			"default": "",
			"description": " The identifier of the record. ",
			"routing": {
				"send": {
					"property": "RecordId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "SUCCEEDED",
			"description": " The status of the provisioning engine execution. ",
			"options": [
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Failure Reason",
			"name": "FailureReason",
			"type": "string",
			"default": "",
			"description": " The reason why the provisioning engine execution failed. ",
			"routing": {
				"send": {
					"property": "FailureReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Resource Identifier",
			"name": "ResourceIdentifier",
			"type": "json",
			"default": "{\n  \"UniqueTag\": {\n    \"Key\": {},\n    \"Value\": {}\n  }\n}",
			"description": " The ID for the provisioned product resources that are part of a resource group. ",
			"routing": {
				"send": {
					"property": "ResourceIdentifier",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Outputs",
			"name": "Outputs",
			"type": "json",
			"default": "[\n  {\n    \"OutputValue\": {},\n    \"Description\": {}\n  }\n]",
			"description": " The output of the provisioning engine execution. ",
			"routing": {
				"send": {
					"property": "Outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": " The idempotency token that identifies the provisioning engine execution. ",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Provision Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Notify Terminate Provisioned Product Engine Workflow Result",
					"value": "AWS242ServiceCatalogService.NotifyTerminateProvisionedProductEngineWorkflowResult"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflow Token",
			"name": "WorkflowToken",
			"type": "string",
			"default": "",
			"description": " The encrypted contents of the terminate engine execution payload that Service Catalog sends after the Terraform product terminate workflow starts. ",
			"routing": {
				"send": {
					"property": "WorkflowToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Record ID",
			"name": "RecordId",
			"type": "string",
			"default": "",
			"description": " The identifier of the record. ",
			"routing": {
				"send": {
					"property": "RecordId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "SUCCEEDED",
			"description": " The status of the terminate engine execution. ",
			"options": [
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Failure Reason",
			"name": "FailureReason",
			"type": "string",
			"default": "",
			"description": " The reason why the terminate engine execution failed. ",
			"routing": {
				"send": {
					"property": "FailureReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": " The idempotency token that identifies the terminate engine execution. ",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Terminate Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Notify Update Provisioned Product Engine Workflow Result",
					"value": "AWS242ServiceCatalogService.NotifyUpdateProvisionedProductEngineWorkflowResult"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Workflow Token",
			"name": "WorkflowToken",
			"type": "string",
			"default": "",
			"description": " The encrypted contents of the update engine execution payload that Service Catalog sends after the Terraform product update workflow starts. ",
			"routing": {
				"send": {
					"property": "WorkflowToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Record ID",
			"name": "RecordId",
			"type": "string",
			"default": "",
			"description": " The identifier of the record. ",
			"routing": {
				"send": {
					"property": "RecordId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "Status",
			"type": "options",
			"default": "SUCCEEDED",
			"description": " The status of the update engine execution. ",
			"options": [
				{
					"name": "SUCCEEDED",
					"value": "SUCCEEDED"
				},
				{
					"name": "FAILED",
					"value": "FAILED"
				}
			],
			"routing": {
				"send": {
					"property": "Status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Failure Reason",
			"name": "FailureReason",
			"type": "string",
			"default": "",
			"description": " The reason why the update engine execution failed. ",
			"routing": {
				"send": {
					"property": "FailureReason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Outputs",
			"name": "Outputs",
			"type": "json",
			"default": "[\n  {\n    \"OutputValue\": {},\n    \"Description\": {}\n  }\n]",
			"description": " The output of the update engine execution. ",
			"routing": {
				"send": {
					"property": "Outputs",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": " The idempotency token that identifies the update engine execution. ",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Notify Update Provisioned Product Engine Workflow Result"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ProvisionProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ProvisionProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Provision Product",
					"value": "AWS242ServiceCatalogService.ProvisionProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Product Name",
			"name": "ProductName",
			"type": "string",
			"default": "",
			"description": "The name of the product. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact Name",
			"name": "ProvisioningArtifactName",
			"type": "string",
			"default": "",
			"description": "The name of the provisioning artifact. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Path ID",
			"name": "PathId",
			"type": "string",
			"default": "",
			"description": "The path identifier of the product. This value is optional if the product has a default path, and required if the product has more than one path. To list the paths for a product, use <a>ListLaunchPaths</a>. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "PathId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Path Name",
			"name": "PathName",
			"type": "string",
			"default": "",
			"description": "The name of the path. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "PathName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product Name",
			"name": "ProvisionedProductName",
			"type": "string",
			"default": "",
			"description": "A user-friendly name for the provisioned product. This value must be unique for the Amazon Web Services account and cannot be updated after the product is provisioned.",
			"routing": {
				"send": {
					"property": "ProvisionedProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Parameters",
			"name": "ProvisioningParameters",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "Parameters specified by the administrator that are required for provisioning the product.",
			"routing": {
				"send": {
					"property": "ProvisioningParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Preferences",
			"name": "ProvisioningPreferences",
			"type": "json",
			"default": "{\n  \"StackSetAccounts\": [\n    null\n  ],\n  \"StackSetRegions\": {},\n  \"StackSetFailureToleranceCount\": {},\n  \"StackSetFailureTolerancePercentage\": {},\n  \"StackSetMaxConcurrencyCount\": {},\n  \"StackSetMaxConcurrencyPercentage\": {}\n}",
			"description": "An object that contains information about the provisioning preferences for a stack set.",
			"routing": {
				"send": {
					"property": "ProvisioningPreferences",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "One or more tags.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Notification Arns",
			"name": "NotificationArns",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Passed to CloudFormation. The SNS topic ARNs to which to publish stack-related events.",
			"routing": {
				"send": {
					"property": "NotificationArns",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provision Token",
			"name": "ProvisionToken",
			"type": "string",
			"default": "",
			"description": "An idempotency token that uniquely identifies the provisioning request.",
			"routing": {
				"send": {
					"property": "ProvisionToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Provision Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.RejectPortfolioShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.RejectPortfolioShare",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Reject Portfolio Share",
					"value": "AWS242ServiceCatalogService.RejectPortfolioShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Portfolio Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Portfolio Share Type",
			"name": "PortfolioShareType",
			"type": "options",
			"default": "IMPORTED",
			"description": "<p>The type of shared portfolios to reject. The default is to reject imported portfolios.</p> <ul> <li> <p> <code>AWS_ORGANIZATIONS</code> - Reject portfolios shared by the management account of your organization.</p> </li> <li> <p> <code>IMPORTED</code> - Reject imported portfolios.</p> </li> <li> <p> <code>AWS_SERVICECATALOG</code> - Not supported. (Throws ResourceNotFoundException.)</p> </li> </ul> <p>For example, <code>aws servicecatalog reject-portfolio-share --portfolio-id \"port-2qwzkwxt3y5fk\" --portfolio-share-type AWS_ORGANIZATIONS</code> </p>",
			"options": [
				{
					"name": "IMPORTED",
					"value": "IMPORTED"
				},
				{
					"name": "AWS SERVICECATALOG",
					"value": "AWS_SERVICECATALOG"
				},
				{
					"name": "AWS ORGANIZATIONS",
					"value": "AWS_ORGANIZATIONS"
				}
			],
			"routing": {
				"send": {
					"property": "PortfolioShareType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reject Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.ScanProvisionedProducts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.ScanProvisionedProducts",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Scan Provisioned Products",
					"value": "AWS242ServiceCatalogService.ScanProvisionedProducts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Access Level Filter",
			"name": "AccessLevelFilter",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The access level to use to obtain results. The default is <code>User</code>.",
			"routing": {
				"send": {
					"property": "AccessLevelFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Scan Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.SearchProducts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.SearchProducts",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Search Products",
					"value": "AWS242ServiceCatalogService.SearchProducts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{}",
			"description": "The search filters. If no search filters are specified, the output includes all products to which the caller has access.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "SortBy",
			"type": "options",
			"default": "Title",
			"description": "The sort field. If no value is specified, the results are not sorted.",
			"options": [
				{
					"name": "Title",
					"value": "Title"
				},
				{
					"name": "Version Count",
					"value": "VersionCount"
				},
				{
					"name": "Creation Date",
					"value": "CreationDate"
				}
			],
			"routing": {
				"send": {
					"property": "SortBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "SortOrder",
			"type": "options",
			"default": "ASCENDING",
			"description": "The sort order. If no value is specified, the results are not sorted.",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"property": "SortOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.SearchProductsAsAdmin",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.SearchProductsAsAdmin",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Search Products As Admin",
					"value": "AWS242ServiceCatalogService.SearchProductsAsAdmin"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{}",
			"description": "The search filters. If no search filters are specified, the output includes all products to which the administrator has access.",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "SortBy",
			"type": "options",
			"default": "Title",
			"description": "The sort field. If no value is specified, the results are not sorted.",
			"options": [
				{
					"name": "Title",
					"value": "Title"
				},
				{
					"name": "Version Count",
					"value": "VersionCount"
				},
				{
					"name": "Creation Date",
					"value": "CreationDate"
				}
			],
			"routing": {
				"send": {
					"property": "SortBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "SortOrder",
			"type": "options",
			"default": "ASCENDING",
			"description": "The sort order. If no value is specified, the results are not sorted.",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"property": "SortOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Product Source",
			"name": "ProductSource",
			"type": "options",
			"default": "ACCOUNT",
			"description": "Access level of the source of the product.",
			"options": [
				{
					"name": "ACCOUNT",
					"value": "ACCOUNT"
				}
			],
			"routing": {
				"send": {
					"property": "ProductSource",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Products As Admin"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageSize",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "PageToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.SearchProvisionedProducts",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Search Provisioned Products",
					"value": "AWS242ServiceCatalogService.SearchProvisionedProducts"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Access Level Filter",
			"name": "AccessLevelFilter",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "The access level to use to obtain results. The default is <code>User</code>.",
			"routing": {
				"send": {
					"property": "AccessLevelFilter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Filters",
			"name": "Filters",
			"type": "json",
			"default": "{}",
			"description": "<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>\"SearchQuery\":[\"status:AVAILABLE\"]</code> </p>",
			"routing": {
				"send": {
					"property": "Filters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Sort By",
			"name": "SortBy",
			"type": "string",
			"default": "",
			"description": "The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.",
			"routing": {
				"send": {
					"property": "SortBy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Sort Order",
			"name": "SortOrder",
			"type": "options",
			"default": "ASCENDING",
			"description": "The sort order. If no value is specified, the results are not sorted.",
			"options": [
				{
					"name": "ASCENDING",
					"value": "ASCENDING"
				},
				{
					"name": "DESCENDING",
					"value": "DESCENDING"
				}
			],
			"routing": {
				"send": {
					"property": "SortOrder",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "PageSize",
			"type": "number",
			"default": 0,
			"description": "The maximum number of items to return with this call.",
			"routing": {
				"send": {
					"property": "PageSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Page Token",
			"name": "PageToken",
			"type": "string",
			"default": "",
			"description": "The page token for the next set of results. To retrieve the first set of results, use null.",
			"routing": {
				"send": {
					"property": "PageToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Search Provisioned Products"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.TerminateProvisionedProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.TerminateProvisionedProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Terminate Provisioned Product",
					"value": "AWS242ServiceCatalogService.TerminateProvisionedProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioned Product Name",
			"name": "ProvisionedProductName",
			"type": "string",
			"default": "",
			"description": "The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.",
			"routing": {
				"send": {
					"property": "ProvisionedProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Terminate Token",
			"name": "TerminateToken",
			"type": "string",
			"default": "",
			"description": "An idempotency token that uniquely identifies the termination request. This token is only valid during the termination process. After the provisioned product is terminated, subsequent requests to terminate the same provisioned product always return <b>ResourceNotFound</b>.",
			"routing": {
				"send": {
					"property": "TerminateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Ignore Errors",
			"name": "IgnoreErrors",
			"type": "boolean",
			"default": true,
			"description": "If set to true, Service Catalog stops managing the specified provisioned product even if it cannot delete the underlying resources.",
			"routing": {
				"send": {
					"property": "IgnoreErrors",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Retain Physical Resources",
			"name": "RetainPhysicalResources",
			"type": "boolean",
			"default": true,
			"description": "When this boolean parameter is set to true, the <code>TerminateProvisionedProduct</code> API deletes the Service Catalog provisioned product. However, it does not remove the CloudFormation stack, stack set, or the underlying resources of the deleted provisioned product. The default value is false.",
			"routing": {
				"send": {
					"property": "RetainPhysicalResources",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Terminate Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateConstraint",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateConstraint",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Constraint",
					"value": "AWS242ServiceCatalogService.UpdateConstraint"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The identifier of the constraint.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The updated description of the constraint.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"displayName": "Parameters",
			"name": "Parameters",
			"type": "string",
			"default": "",
			"description": "<p>The constraint parameters, in JSON format. The syntax depends on the constraint type as follows:</p> <dl> <dt>LAUNCH</dt> <dd> <p>You are required to specify either the <code>RoleArn</code> or the <code>LocalRoleName</code> but can't use both.</p> <p>Specify the <code>RoleArn</code> property as follows:</p> <p> <code>{\"RoleArn\" : \"arn:aws:iam::123456789012:role/LaunchRole\"}</code> </p> <p>Specify the <code>LocalRoleName</code> property as follows:</p> <p> <code>{\"LocalRoleName\": \"SCBasicLaunchRole\"}</code> </p> <p>If you specify the <code>LocalRoleName</code> property, when an account uses the launch constraint, the IAM role with that name in the account will be used. This allows launch-role constraints to be account-agnostic so the administrator can create fewer resources per shared account.</p> <note> <p>The given role name must exist in the account used to create the launch constraint and the account of the user who launches a product with this launch constraint.</p> </note> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>LAUNCH</code> constraint on a product and portfolio.</p> </dd> <dt>NOTIFICATION</dt> <dd> <p>Specify the <code>NotificationArns</code> property as follows:</p> <p> <code>{\"NotificationArns\" : [\"arn:aws:sns:us-east-1:123456789012:Topic\"]}</code> </p> </dd> <dt>RESOURCE_UPDATE</dt> <dd> <p>Specify the <code>TagUpdatesOnProvisionedProduct</code> property as follows:</p> <p> <code>{\"Version\":\"2.0\",\"Properties\":{\"TagUpdateOnProvisionedProduct\":\"String\"}}</code> </p> <p>The <code>TagUpdatesOnProvisionedProduct</code> property accepts a string value of <code>ALLOWED</code> or <code>NOT_ALLOWED</code>.</p> </dd> <dt>STACKSET</dt> <dd> <p>Specify the <code>Parameters</code> property as follows:</p> <p> <code>{\"Version\": \"String\", \"Properties\": {\"AccountList\": [ \"String\" ], \"RegionList\": [ \"String\" ], \"AdminRole\": \"String\", \"ExecutionRole\": \"String\"}}</code> </p> <p>You cannot have both a <code>LAUNCH</code> and a <code>STACKSET</code> constraint.</p> <p>You also cannot have more than one <code>STACKSET</code> constraint on a product and portfolio.</p> <p>Products with a <code>STACKSET</code> constraint will launch an CloudFormation stack set.</p> </dd> <dt>TEMPLATE</dt> <dd> <p>Specify the <code>Rules</code> property. For more information, see <a href=\"http://docs.aws.amazon.com/servicecatalog/latest/adminguide/reference-template_constraint_rules.html\">Template Constraint Rules</a>.</p> </dd> </dl>",
			"routing": {
				"send": {
					"property": "Parameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Constraint"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdatePortfolio",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Portfolio",
					"value": "AWS242ServiceCatalogService.UpdatePortfolio"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The portfolio identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "DisplayName",
			"type": "string",
			"default": "",
			"description": "The name to use for display purposes.",
			"routing": {
				"send": {
					"property": "DisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The updated description of the portfolio.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Provider Name",
			"name": "ProviderName",
			"type": "string",
			"default": "",
			"description": "The updated name of the portfolio provider.",
			"routing": {
				"send": {
					"property": "ProviderName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Add Tags",
			"name": "AddTags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags to add.",
			"routing": {
				"send": {
					"property": "AddTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Remove Tags",
			"name": "RemoveTags",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tags to remove.",
			"routing": {
				"send": {
					"property": "RemoveTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolioShare",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdatePortfolioShare",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Portfolio Share",
					"value": "AWS242ServiceCatalogService.UpdatePortfolioShare"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Portfolio ID",
			"name": "PortfolioId",
			"type": "string",
			"default": "",
			"description": "The unique identifier of the portfolio for which the share will be updated.",
			"routing": {
				"send": {
					"property": "PortfolioId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Account ID",
			"name": "AccountId",
			"type": "string",
			"default": "",
			"description": "The Amazon Web Services account Id of the recipient account. This field is required when updating an external account to account type share.",
			"routing": {
				"send": {
					"property": "AccountId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Organization Node",
			"name": "OrganizationNode",
			"type": "json",
			"default": "{\n  \"Value\": {}\n}",
			"description": "Information about the organization node.",
			"routing": {
				"send": {
					"property": "OrganizationNode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Share Tag Options",
			"name": "ShareTagOptions",
			"type": "boolean",
			"default": true,
			"description": "Enables or disables <code>TagOptions</code> sharing for the portfolio share. If this field is not provided, the current state of TagOptions sharing on the portfolio share will not be modified.",
			"routing": {
				"send": {
					"property": "ShareTagOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Share Principals",
			"name": "SharePrincipals",
			"type": "boolean",
			"default": true,
			"description": "A flag to enables or disables <code>Principals</code> sharing in the portfolio. If this field is not provided, the current state of the <code>Principals</code> sharing on the portfolio share will not be modified. ",
			"routing": {
				"send": {
					"property": "SharePrincipals",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Portfolio Share"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Product",
					"value": "AWS242ServiceCatalogService.UpdateProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The updated product name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "Owner",
			"type": "string",
			"default": "",
			"description": "The updated owner of the product.",
			"routing": {
				"send": {
					"property": "Owner",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The updated description of the product.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Distributor",
			"name": "Distributor",
			"type": "string",
			"default": "",
			"description": "The updated distributor of the product.",
			"routing": {
				"send": {
					"property": "Distributor",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Support Description",
			"name": "SupportDescription",
			"type": "string",
			"default": "",
			"description": "The updated support description for the product.",
			"routing": {
				"send": {
					"property": "SupportDescription",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Support Email",
			"name": "SupportEmail",
			"type": "string",
			"default": "",
			"description": "The updated support email for the product.",
			"routing": {
				"send": {
					"property": "SupportEmail",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Support URL",
			"name": "SupportUrl",
			"type": "string",
			"default": "",
			"description": "The updated support URL for the product.",
			"routing": {
				"send": {
					"property": "SupportUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Add Tags",
			"name": "AddTags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tags to add to the product.",
			"routing": {
				"send": {
					"property": "AddTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Remove Tags",
			"name": "RemoveTags",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tags to remove from the product.",
			"routing": {
				"send": {
					"property": "RemoveTags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Source Connection",
			"name": "SourceConnection",
			"type": "json",
			"default": "{\n  \"ConnectionParameters\": {}\n}",
			"description": "<p>Specifies connection details for the updated product and syncs the product to the connection source artifact. This automatically manages the product's artifacts based on changes to the source. The <code>SourceConnection</code> parameter consists of the following sub-fields.</p> <ul> <li> <p> <code>Type</code> </p> </li> <li> <p> <code>ConnectionParamters</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "SourceConnection",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProduct",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateProvisionedProduct",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Provisioned Product",
					"value": "AWS242ServiceCatalogService.UpdateProvisionedProduct"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioned Product Name",
			"name": "ProvisionedProductName",
			"type": "string",
			"default": "",
			"description": "The name of the provisioned product. You cannot specify both <code>ProvisionedProductName</code> and <code>ProvisionedProductId</code>.",
			"routing": {
				"send": {
					"property": "ProvisionedProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the product. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Product Name",
			"name": "ProductName",
			"type": "string",
			"default": "",
			"description": "The name of the product. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProductName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Artifact Name",
			"name": "ProvisioningArtifactName",
			"type": "string",
			"default": "",
			"description": "The name of the provisioning artifact. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Path ID",
			"name": "PathId",
			"type": "string",
			"default": "",
			"description": "The path identifier. This value is optional if the product has a default path, and required if the product has more than one path. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "PathId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Path Name",
			"name": "PathName",
			"type": "string",
			"default": "",
			"description": "The name of the path. You must provide the name or ID, but not both.",
			"routing": {
				"send": {
					"property": "PathName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Parameters",
			"name": "ProvisioningParameters",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {},\n    \"UsePreviousValue\": {}\n  }\n]",
			"description": "The new parameters.",
			"routing": {
				"send": {
					"property": "ProvisioningParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Provisioning Preferences",
			"name": "ProvisioningPreferences",
			"type": "json",
			"default": "{\n  \"StackSetAccounts\": [\n    null\n  ],\n  \"StackSetRegions\": {},\n  \"StackSetFailureToleranceCount\": {},\n  \"StackSetFailureTolerancePercentage\": {},\n  \"StackSetMaxConcurrencyCount\": {},\n  \"StackSetMaxConcurrencyPercentage\": {},\n  \"StackSetOperationType\": {}\n}",
			"description": "An object that contains information about the provisioning preferences for a stack set.",
			"routing": {
				"send": {
					"property": "ProvisioningPreferences",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "One or more tags. Requires the product to have <code>RESOURCE_UPDATE</code> constraint with <code>TagUpdatesOnProvisionedProduct</code> set to <code>ALLOWED</code> to allow tag updates.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Update Token",
			"name": "UpdateToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token that uniquely identifies the provisioning update request.",
			"routing": {
				"send": {
					"property": "UpdateToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisionedProductProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateProvisionedProductProperties",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Provisioned Product Properties",
					"value": "AWS242ServiceCatalogService.UpdateProvisionedProductProperties"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product ID",
			"name": "ProvisionedProductId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioned product.",
			"routing": {
				"send": {
					"property": "ProvisionedProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioned Product Properties",
			"name": "ProvisionedProductProperties",
			"type": "json",
			"default": "{}",
			"description": "<p>A map that contains the provisioned product properties to be updated.</p> <p>The <code>LAUNCH_ROLE</code> key accepts role ARNs. This key allows an administrator to call <code>UpdateProvisionedProductProperties</code> to update the launch role that is associated with a provisioned product. This role is used when an end user calls a provisioning operation such as <code>UpdateProvisionedProduct</code>, <code>TerminateProvisionedProduct</code>, or <code>ExecuteProvisionedProductServiceAction</code>. Only a role ARN is valid. A user ARN is invalid. </p> <p>The <code>OWNER</code> key accepts user ARNs, IAM role ARNs, and STS assumed-role ARNs. The owner is the user that has permission to see, update, terminate, and execute service actions in the provisioned product.</p> <p>The administrator can change the owner of a provisioned product to another IAM or STS entity within the same account. Both end user owners and administrators can see ownership history of the provisioned product using the <code>ListRecordHistory</code> API. The new owner can describe all past records for the provisioned product using the <code>DescribeRecord</code> API. The previous owner can no longer use <code>DescribeRecord</code>, but can still see the product's history from when he was an owner using <code>ListRecordHistory</code>.</p> <p>If a provisioned product ownership is assigned to an end user, they can see and perform any action through the API or Service Catalog console such as update, terminate, and execute service actions. If an end user provisions a product and the owner is updated to someone else, they will no longer be able to see or perform any actions through API or the Service Catalog console on that provisioned product.</p>",
			"routing": {
				"send": {
					"property": "ProvisionedProductProperties",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Idempotency Token",
			"name": "IdempotencyToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token that uniquely identifies the provisioning product update request.",
			"routing": {
				"send": {
					"property": "IdempotencyToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioned Product Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateProvisioningArtifact",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateProvisioningArtifact",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Provisioning Artifact",
					"value": "AWS242ServiceCatalogService.UpdateProvisioningArtifact"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Product ID",
			"name": "ProductId",
			"type": "string",
			"default": "",
			"description": "The product identifier.",
			"routing": {
				"send": {
					"property": "ProductId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Provisioning Artifact ID",
			"name": "ProvisioningArtifactId",
			"type": "string",
			"default": "",
			"description": "The identifier of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "ProvisioningArtifactId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The updated name of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The updated description of the provisioning artifact.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "Active",
			"type": "boolean",
			"default": true,
			"description": "<p>Indicates whether the product version is active.</p> <p>Inactive provisioning artifacts are invisible to end users. End users cannot launch or update a provisioned product from an inactive provisioning artifact.</p>",
			"routing": {
				"send": {
					"property": "Active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Guidance",
			"name": "Guidance",
			"type": "options",
			"default": "DEFAULT",
			"description": "<p>Information set by the administrator to provide guidance to end users about which provisioning artifacts to use.</p> <p>The <code>DEFAULT</code> value indicates that the product version is active.</p> <p>The administrator can set the guidance to <code>DEPRECATED</code> to inform users that the product version is deprecated. Users are able to make updates to a provisioned product of a deprecated version but cannot launch new provisioned products using a deprecated version.</p>",
			"options": [
				{
					"name": "DEFAULT",
					"value": "DEFAULT"
				},
				{
					"name": "DEPRECATED",
					"value": "DEPRECATED"
				}
			],
			"routing": {
				"send": {
					"property": "Guidance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Provisioning Artifact"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateServiceAction",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateServiceAction",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Service Action",
					"value": "AWS242ServiceCatalogService.UpdateServiceAction"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The self-service action identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The self-service action name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "Definition",
			"name": "Definition",
			"type": "json",
			"default": "{}",
			"description": "A map that defines the self-service action.",
			"routing": {
				"send": {
					"property": "Definition",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The self-service action description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "Accept Language",
			"name": "AcceptLanguage",
			"type": "string",
			"default": "",
			"description": "<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>",
			"routing": {
				"send": {
					"property": "AcceptLanguage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Service Action"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=AWS242ServiceCatalogService.UpdateTagOption",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tag Option"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "AWS242ServiceCatalogService.UpdateTagOption",
			"type": "options",
			"options": [
				{
					"name": "AWS 242 Service Catalog Service Update Tag Option",
					"value": "AWS242ServiceCatalogService.UpdateTagOption"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tag Option"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The TagOption identifier.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "Value",
			"type": "string",
			"default": "",
			"description": "The updated value.",
			"routing": {
				"send": {
					"property": "Value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "Active",
			"type": "boolean",
			"default": true,
			"description": "The updated active state.",
			"routing": {
				"send": {
					"property": "Active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tag Option"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Tag Option"
					]
				}
			}
		},
];
