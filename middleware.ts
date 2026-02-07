import { withAuth } from "next-auth/middleware";

export default withAuth({
    pages: {
        signIn: "/login",
    },
});

export const config = {
    matcher: [
        "/deepfake-detector/:path*",
        "/news-verifier/:path*",
        "/forensics-lab/:path*",
        "/report-history/:path*",
        "/profile/:path*",
        "/settings/:path*"
    ]
};
