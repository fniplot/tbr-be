PHONY: build run up down tbr-be-project

# Docker の project コンテナ内で実行してください。

# 1. SSL証明書検証を一時的に無効化
# 2. SAMビルド実行
# 3. 完了後は元に戻す（セキュリティのため）
build: # アプリケーションをビルド
	npm config set strict-ssl false
	sam build
	npm config set strict-ssl true

deploy: # AWS にデプロイ
	sam build
	sam deploy

logs: # AWS Lambda の CloudWatch ログを出力
	sam logs -n HelloWorldFunction --tail

ssm-client: # SSM で EC2 に接続
	aws ssm start-session --target i-0a56c7e6f8b241f1d

# aws ec2 describe-instances --instance-ids i-06bc7263ee61df5b0 --query 'Reservations[0].Instances[0].VpcId'
# aws elbv2 describe-load-balancers --names tbr-be-internal-alb --query 'LoadBalancers[0].VpcId'

# Internal ALBのDNS名を取得
# aws elbv2 describe-load-balancers --names tbr-be-internal-alb --query 'LoadBalancers[0].DNSName'

### 3. Lambda関数の直接テスト
# Lambda関数が正常に動作するか確認
# aws lambda invoke --function-name tbr-be-HelloWorldFunction-ZtTBxNZFy2n4 response.json
# cat response.json

# ### 4. ネットワーク到達性確認
# nslookup internal-tbr-be-internal-alb-1250968576.ap-northeast-1.elb.amazonaws.com

# ネットワークの状態を確認
# dig internal-tbr-be-internal-alb-1250968576.ap-northeast-1.elb.amazonaws.com

# curl internal-tbr-be-internal-alb-1250968576.ap-northeast-1.elb.amazonaws.com