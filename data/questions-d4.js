// Domain 4: Data Security and Governance
Q('D4', 'AWS KMS',
  'What is the difference between SSE-S3 and SSE-KMS for S3 objects?',
  ['SSE-KMS uses KMS keys you can control, audit through CloudTrail and restrict with key policies; SSE-S3 uses S3-managed keys', 'SSE-S3 uses customer-managed KMS keys', 'They are identical', 'SSE-KMS does not encrypt data at rest'],
  0, 'SSE-S3 uses keys fully managed by S3. SSE-KMS uses KMS keys (AWS managed or customer managed), giving control, key policies, rotation options and CloudTrail audit of key usage.');

Q('D4', 'AWS KMS',
  'Which statement about KMS customer managed keys is correct?',
  ['Automatic rotation can be enabled and creates new key material while keeping the same key ID and ARN', 'Rotation changes the key ARN', 'They cannot be rotated', 'Rotation re-encrypts all existing ciphertext immediately'],
  0, 'With automatic rotation, KMS rotates key material (yearly by default) while the key ID/ARN stays the same; old material is retained to decrypt existing data.');

Q('D4', 'AWS KMS',
  'Why is envelope encryption used with KMS for large data?',
  ['KMS encrypts only small payloads (up to 4 KB), so a data key encrypts the data and KMS encrypts the data key', 'KMS cannot generate keys', 'It avoids IAM', 'It is required only for S3'],
  0, 'KMS Encrypt handles up to 4 KB directly. For larger data, GenerateDataKey returns a plaintext data key (to encrypt data) and an encrypted copy of it to store alongside.');

Q('D4', 'Amazon S3',
  'Which bucket policy statement enforces encryption in transit for all requests?',
  ['Deny when aws:SecureTransport is false', 'Allow when aws:SecureTransport is true only for root', 'Deny when s3:x-amz-acl is private', 'Allow all HTTPS'],
  0, 'A Deny with the condition aws:SecureTransport = false blocks any request not using TLS.');

Q('D4', 'Amazon S3',
  'Which setting helps prevent accidental public exposure of data across an entire AWS account?',
  ['S3 Block Public Access at the account level', 'Object tagging', 'Lifecycle rules', 'Transfer Acceleration'],
  0, 'Block Public Access overrides ACLs and policies that would grant public access, and can be applied per bucket or account-wide.');

Q('D4', 'Amazon Macie',
  'A company must discover which S3 buckets contain PII such as names, credit card numbers or SSNs. Which service?',
  ['Amazon Macie', 'AWS Shield', 'AWS WAF', 'Amazon Inspector'],
  0, 'Macie uses machine learning and pattern matching to discover and report sensitive data in S3 and evaluates bucket security posture.');

Q('D4', 'AWS Lake Formation',
  'Analysts should see only certain columns and rows of a table in the Glue Data Catalog, regardless of whether they query via Athena, Redshift Spectrum or EMR. Which service provides centralized fine-grained access control?',
  ['AWS Lake Formation', 'S3 ACLs', 'CloudTrail', 'Amazon Macie'],
  0, 'Lake Formation provides database, table, column, row and cell-level permissions for data in S3 and the Data Catalog, enforced across integrated engines.');

Q('D4', 'AWS IAM',
  'A Glue job must read from one S3 bucket and write to another. How should permissions be granted following least privilege?',
  ['Attach an IAM role to the job with only the required s3 actions on those specific buckets/prefixes', 'Embed access keys in the script', 'Use the root account', 'Grant AdministratorAccess'],
  0, 'Use an IAM role (assumed by the Glue service) with scoped permissions. Never embed long-lived access keys or use root.');

Q('D4', 'AWS IAM',
  'A partner AWS account needs temporary access to a dataset in your S3 bucket. What is the best practice?',
  ['Create an IAM role in your account that the partner account can assume (or use a bucket policy for the partner principal)', 'Share an IAM user\'s access keys', 'Make the bucket public', 'Share the root password'],
  0, 'Cross-account access uses role assumption (temporary credentials) or resource-based policies; avoid sharing long-term credentials.');

Q('D4', 'AWS IAM',
  'Which feature sets the MAXIMUM permissions an IAM identity can have, regardless of its identity-based policies?',
  ['Permissions boundary', 'Inline policy', 'Session tag', 'Resource tag'],
  0, 'A permissions boundary defines the upper limit of permissions; effective permissions are the intersection of the boundary and identity policies. SCPs similarly cap accounts in an organization.');

Q('D4', 'AWS Organizations',
  'Which mechanism can prevent ALL principals in member accounts (including administrators) from using services outside approved Regions?',
  ['A service control policy (SCP) using the aws:RequestedRegion condition', 'An IAM user policy in each account', 'A security group', 'A bucket policy'],
  0, 'SCPs set guardrails on the maximum permissions available in accounts of an organization and can deny actions outside allowed Regions.');

Q('D4', 'AWS Secrets Manager',
  'Database credentials must be stored securely and rotated automatically every 30 days. Which service?',
  ['AWS Secrets Manager', 'Systems Manager Parameter Store standard parameter', 'S3 object', 'Environment variables in plain text'],
  0, 'Secrets Manager stores secrets and supports automatic rotation (using Lambda) for RDS, Redshift, DocumentDB and custom secrets. Parameter Store does not natively rotate.');

Q('D4', 'Amazon Redshift',
  'A BI team should see masked card numbers while compliance staff see full values, in the same Redshift table. Which feature?',
  ['Dynamic data masking policies', 'Elastic resize', 'Snapshots', 'Concurrency scaling'],
  0, 'Redshift dynamic data masking applies policies that return masked values based on the user or role, with no data duplication. Column-level GRANTs and row-level security also exist.');

Q('D4', 'Amazon Redshift',
  'How can a Redshift cluster\'s data at rest be encrypted?',
  ['Enable encryption using AWS KMS keys (or HSM)', 'Redshift cannot encrypt data', 'Only by encrypting each query', 'By disabling snapshots'],
  0, 'Redshift supports encryption at rest using KMS (or HSM); encrypted clusters also encrypt their snapshots.');

Q('D4', 'Networking',
  'A Glue job running in a VPC without internet access must read from S3. What is the most cost-efficient and secure solution?',
  ['An S3 gateway VPC endpoint', 'A NAT gateway to the internet', 'A public S3 bucket', 'AWS Direct Connect'],
  0, 'Gateway endpoints for S3 (and DynamoDB) are free and keep traffic on the AWS network. Other services use interface endpoints (PrivateLink).');

Q('D4', 'Networking',
  'What is the difference between a security group and a network ACL?',
  ['Security groups are stateful and attach to ENIs; NACLs are stateless and apply at the subnet level', 'Security groups are stateless', 'NACLs are stateful', 'They are the same'],
  0, 'Security groups track connection state (return traffic automatically allowed) and only support allow rules. NACLs are stateless and evaluate both inbound and outbound rules.');

Q('D4', 'Networking',
  'Which service lets resources in a VPC privately access a supported AWS service or another VPC\'s service using private IPs, without traversing the internet?',
  ['AWS PrivateLink (interface VPC endpoints)', 'Internet gateway', 'Route 53 public zone', 'AWS Shield'],
  0, 'PrivateLink exposes services privately through interface endpoints (ENIs) in your VPC.');

Q('D4', 'AWS Glue',
  'A Glue connection to a JDBC database in a VPC needs the job\'s network interfaces to communicate with each other. What is required in the security group?',
  ['A self-referencing inbound rule allowing all TCP traffic from the same security group', 'No rules are needed', 'Open to 0.0.0.0/0', 'A NAT gateway only'],
  0, 'Glue requires a self-referencing rule so that its worker ENIs can communicate with each other within the security group.');

Q('D4', 'Amazon S3',
  'Objects in a source bucket are encrypted with SSE-KMS and replicated cross-Region. What extra configuration is needed?',
  ['Enable replication of KMS-encrypted objects and specify a KMS key in the destination Region, with the role permitted to use both keys', 'None; it works automatically', 'Disable encryption', 'Use SSE-C'],
  0, 'By default S3 does not replicate SSE-KMS objects; you must opt in and provide a destination KMS key, and the replication role needs permissions on both keys.');

Q('D4', 'AWS KMS',
  'A global application needs to encrypt data in one Region and decrypt it in another without re-encrypting or calling cross-Region APIs. Which KMS feature?',
  ['Multi-Region keys', 'Key aliases', 'Imported key material only', 'Grants'],
  0, 'Multi-Region keys have the same key ID and key material in different Regions, enabling interoperable encryption and decryption across Regions.');

Q('D4', 'Amazon DynamoDB',
  'How can IAM restrict a user to only the DynamoDB items where the partition key equals their own user ID?',
  ['Fine-grained access control using the dynamodb:LeadingKeys condition key', 'Using S3 ACLs', 'Using security groups', 'It cannot be done'],
  0, 'The dynamodb:LeadingKeys condition (often with policy variables such as the user ID) limits access to items with specific partition key values.');

Q('D4', 'AWS CloudTrail',
  'The auditors want proof that CloudTrail log files have not been modified after delivery. Which feature?',
  ['CloudTrail log file integrity validation', 'S3 Transfer Acceleration', 'Lifecycle policies', 'CloudWatch metric filters'],
  0, 'Log file integrity validation creates signed digest files (SHA-256 with RSA signing) so you can verify that log files were not altered or deleted.');

Q('D4', 'AWS Backup',
  'Backups must be protected from deletion or retention changes, even by administrators, to meet WORM requirements. Which feature?',
  ['AWS Backup Vault Lock', 'Backup plans', 'Cross-Region copy only', 'Tag policies'],
  0, 'Vault Lock enforces a WORM state on backup vaults so recovery points cannot be deleted or have retention altered, in compliance mode once the cooling-off period ends.');

Q('D4', 'Amazon MSK',
  'Which TWO are authentication/authorization options for clients connecting to MSK?',
  ['IAM access control', 'SASL/SCRAM with credentials stored in Secrets Manager', 'Anonymous access only', 'S3 ACLs'],
  [0, 1], 'MSK supports IAM access control, SASL/SCRAM (credentials in Secrets Manager), mutual TLS client authentication and unauthenticated access if enabled. S3 ACLs are unrelated.');

Q('D4', 'AWS WAF',
  'A public data API behind API Gateway must block SQL injection and rate-limit abusive IPs. Which service?',
  ['AWS WAF', 'AWS Config', 'AWS KMS', 'Amazon Macie'],
  0, 'AWS WAF is a layer-7 web application firewall with managed and custom rules (SQLi, XSS) and rate-based rules; it integrates with API Gateway, ALB and CloudFront.');

Q('D4', 'AWS Shield',
  'Which service provides managed DDoS protection, with Standard enabled automatically at no cost?',
  ['AWS Shield', 'AWS KMS', 'AWS Secrets Manager', 'Amazon Macie'],
  0, 'Shield Standard automatically protects against common layer 3/4 DDoS attacks; Shield Advanced adds extra detection, cost protection and response team support.');

Q('D4', 'Amazon S3',
  'A user needs to download a private S3 object through a link that expires in 15 minutes. What should be used?',
  ['A presigned URL', 'Making the object public', 'Sharing IAM keys', 'A lifecycle rule'],
  0, 'A presigned URL grants time-limited access using the permissions of the signer, without making the object public.');

Q('D4', 'Data governance',
  'To satisfy a "right to erasure" request, a data lake on S3 must delete a user\'s records from large Parquet datasets efficiently. Which approach helps?',
  ['Use an open table format (such as Iceberg) that supports row-level deletes, or rewrite affected partitions', 'Delete the whole bucket', 'Ignore the request', 'Only delete from the Data Catalog'],
  0, 'Plain Parquet files are immutable, so deleting rows means rewriting files. Table formats like Iceberg, Delta or Hudi support row-level deletes and compaction. Deleting catalog entries does not remove the data.');

Q('D4', 'Amazon Athena',
  'Athena query results must be encrypted and stored in a specific bucket for a team. How can this be enforced?',
  ['Configure the workgroup with a result location and encryption, and enforce workgroup settings', 'Tell users to be careful', 'Use CloudFront', 'Use EBS encryption'],
  0, 'Workgroups can specify the query result location and encryption (SSE-S3, SSE-KMS, CSE-KMS) and override client-side settings.');

Q('D4', 'Amazon CloudWatch',
  'Sensitive application logs in CloudWatch Logs must be encrypted with a key you control. What should you do?',
  ['Associate a KMS key with the log group', 'Nothing; you cannot change it', 'Use SSE-C', 'Encrypt the EC2 volume only'],
  0, 'CloudWatch Logs encrypts data at rest by default, and you can associate a customer managed KMS key with a log group for additional control.');

Q('D4', 'AWS IAM',
  'Workforce users should sign in to multiple AWS accounts using their corporate identity provider with temporary credentials. Which service?',
  ['AWS IAM Identity Center', 'Creating IAM users in every account', 'Root accounts', 'Amazon Macie'],
  0, 'IAM Identity Center centralizes workforce access across accounts and applications using an external IdP or built-in directory, issuing temporary credentials.');

Q('D4', 'AWS Lake Formation',
  'How does Lake Formation permission enforcement differ from S3 bucket policies alone for governed data lakes?',
  ['Lake Formation vends temporary credentials and applies table/column/row permissions to integrated services, centrally managing grants', 'It only works for EC2', 'It replaces KMS', 'It has no cross-account support'],
  0, 'Lake Formation centralizes grants on catalog resources and provides credential vending to integrated engines (Athena, Redshift Spectrum, EMR, Glue), and supports cross-account sharing.');

Q('D4', 'Data governance',
  'Which service can tag and catalog data lineage and business metadata for discovery across the organization?',
  ['Amazon DataZone', 'Amazon SQS', 'AWS Snowball', 'AWS Shield'],
  0, 'Amazon DataZone is a data management service for cataloging, discovering, sharing and governing data across organizational boundaries.');

Q('D4', 'Amazon DynamoDB',
  'Is data in DynamoDB tables encrypted at rest by default?',
  ['Yes, all tables are encrypted at rest (you can choose AWS owned, AWS managed or customer managed keys)', 'No, it must be enabled manually', 'Only in provisioned mode', 'Only with DAX'],
  0, 'DynamoDB encrypts all data at rest; you can choose between AWS owned, AWS managed and customer managed KMS keys.');
