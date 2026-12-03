FROM golang:1.26-alpine AS builder

WORKDIR /src
COPY go.mod ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o /out/phantomtrails-backend .
RUN mkdir -p /app/data && chown 65532:65532 /app/data

FROM gcr.io/distroless/static-debian12

WORKDIR /app
COPY --from=builder /out/phantomtrails-backend /app/phantomtrails-backend
COPY --from=builder --chown=65532:65532 /app/data /app/data

ENV PORT=8080
EXPOSE 8080

USER nonroot:nonroot
ENTRYPOINT ["/app/phantomtrails-backend"]
