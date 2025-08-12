FROM amazonlinux:2023

# 基本ツールをインストール
# git は sam の実行に必要のためインストール
# yarn コマンドをインストールするため、nodejs、npm をインストール
# direnv をインストールするために、go、make をインストール
RUN dnf update \
    && dnf install -y \
        wget \
        unzip \
        nodejs \
        npm \
        git \
        awscli \
        go \
        make \
    && dnf clean all \
    && rm -rf /var/cache/dnf

# package.json のパッケージを
# パッケージをインストールするために yarn を使います
RUN npm install -g \
    yarn \
    # npm@6 をインストールする理由は、sam build する際、過去バージョンのオプションを
    # 方法を使っているためです。それに対処するために過去の npm にダウンロードグレードしています。
    npm@6 \
    && npm cache clean --force

# direnv をインストール
WORKDIR /usr/local/src/
RUN git clone https://github.com/direnv/direnv \
    && cd direnv \
    && make install \
    && cd ../ \
    && rm -rf direnv

# AWS SAM をインストール
WORKDIR /tmp
RUN wget https://github.com/aws/aws-sam-cli/releases/latest/download/aws-sam-cli-linux-x86_64.zip \ 
    && unzip aws-sam-cli-linux-x86_64.zip -d sam-installation \
    && ./sam-installation/install \
    && rm -rf aws-sam-cli-linux-x86_64.zip sam-installation

# Session Manager Pluginをインストール
WORKDIR /tmp
RUN wget -O session-manager-plugin.rpm https://s3.amazonaws.com/session-manager-downloads/plugin/latest/linux_64bit/session-manager-plugin.rpm \
    && dnf install -y session-manager-plugin.rpm \
    && rm -f session-manager-plugin.rpm

# デフォルトのユーザー情報を設定
ARG USER_ID=1000
ARG GROUP_ID=1000
ARG DYNAMIC_USER=appuser
ARG DYNAMIC_HOME=/home/appuser

# 動的にユーザーとホームディレクトリを作成
RUN groupadd -g ${GROUP_ID} ${DYNAMIC_USER}group && \
    useradd -u ${USER_ID} -g ${DYNAMIC_USER}group -m -d ${DYNAMIC_HOME} -s /bin/bash ${DYNAMIC_USER}

# ホームディレクトリの権限を設定
RUN chown -R ${USER_ID}:${GROUP_ID} ${DYNAMIC_HOME}

# .bashrc にdirenv hook を追加
RUN echo 'eval "$(direnv hook bash)"' >> ${DYNAMIC_HOME}/.bashrc

USER ${DYNAMIC_USER}
ENV HOME=${DYNAMIC_HOME}
WORKDIR /workspace
