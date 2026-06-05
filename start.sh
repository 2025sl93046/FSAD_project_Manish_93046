#!/bin/bash
export JAVA_HOME=$(/usr/libexec/java_home)
java -jar criminal-detention-portal/target/criminal-detention-portal-1.0.0.jar &
cd detention-portal-ui && npm run dev
