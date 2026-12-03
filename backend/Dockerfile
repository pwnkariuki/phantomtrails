FROM golang:1.22-alpine AS builder

WORKDIR /src
COPY go.mod ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -o /out/phantomtrails-backend .

FROM gcr.io/distroless/static-debian12

WORKDIR /app
COPY --from=builder /out/phantomtrails-backend /app/phantomtrails-backend

ENV PORT=8080
EXPOSE 8080

USER nonroot:nonroot
ENTRYPOINT ["/app/phantomtrails-backend"]
