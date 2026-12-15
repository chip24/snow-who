FROM ruby:3.3-slim
WORKDIR /app
COPY Gemfile ./
RUN bundle install
COPY server.rb ./
COPY public ./public
USER nobody
ENV PORT=3000
EXPOSE 3000
CMD ["bundle","exec","ruby","server.rb"]
