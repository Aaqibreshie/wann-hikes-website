import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "flex", 
      alignItems: "center", 
      justifyContent: "center",
      background: "var(--bg-dark)",
      paddingTop: "80px"
    }}>
      <SignUp 
        appearance={{
          elements: {
            formButtonPrimary: {
              backgroundColor: "var(--accent-gold)",
              color: "#1a1a1a",
              "&:hover": {
                backgroundColor: "var(--accent-gold-hover)",
              },
            },
            card: {
              backgroundColor: "rgba(30, 30, 30, 0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(10px)",
            },
            headerTitle: {
              color: "white",
              fontFamily: "var(--font-outfit)"
            },
            headerSubtitle: {
              color: "rgba(255,255,255,0.7)"
            },
            socialButtonsBlockButton: {
              backgroundColor: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "white",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.1)",
              }
            },
            formFieldLabel: {
              color: "rgba(255,255,255,0.9)"
            },
            formFieldInput: {
              backgroundColor: "rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.2)",
              color: "white"
            },
            footerActionText: {
              color: "rgba(255,255,255,0.7)"
            },
            footerActionLink: {
              color: "var(--accent-gold)",
              "&:hover": {
                color: "var(--accent-gold-hover)",
              }
            }
          },
        }}
      />
    </div>
  );
}
