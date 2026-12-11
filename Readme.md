
```mermaid
---
config:
  layout: elk
  theme: neutral
---
flowchart TB

    LOAD[Animated Loading Screen] --> A[Homepage]
    A --> B["FFC Introduction<br>Mission, Vision and Positioning"]
    B --> C["Partners<br>Indian and International Logo Marquees"]
    C --> D["Bootcamps<br>Photographs and Learning Outcomes"]
    D --> E[Engage with Us]
    E --> J["ISS / Startathon<br>Introduction and Experience"]
    J --> K[Mentors]
    K --> L[Rant Box]
    L --> M[Advisory Board]
    M --> N["Stay Curious"]
    N --> O[Invite FFC to Campus]
    O --> P[Team behind FFC]
    P --> Q[Contact Us]

    subgraph S1["Bootcamp Page"]
        BC1[Types and Activities]
        BC2[Previous Bootcamps]
        BC3[Outcomes and Testimonials]
    end
    D -.-> S1

    subgraph S2["Interactive Experiences"]
        F[Card Game]
        G[InnoQuiz]
        H[Startup Slot Machine]
        I[Career Climate Quiz]
    end
    E -.-> S2

    subgraph S3["Dedicated ISS Page"]
        ISS1[About ISS]
        ISS2[Projects]
        ISS3[Pedagogy]
        ISS4[Past Winners]
        ISS5[Media]
        ISS6[Reports]
    end
    J -.-> S3

    subgraph S4["Global Mentor Network"]
        MG[Interactive Globe]
        MC[Mentor Carousel]
        MP[Mentor Profiles]
        MG --> MP
        MC --> MP
    end
    K -.-> S4

    subgraph S5["Rant Box"]
        R1[Select Category]
        R2[Submit Rant]
        R3[Moderation - TBD]
        R4[Community Feed]
        R5[Featured Rants]
        R1 --> R2 --> R3 --> R4
        R4 --> R5
    end
    L -.-> S5

    subgraph S6["Knowledge and Resources"]
        N1[Blogs]
        N2[Podcasts]
        N3[News and Articles]
        N4[Books and Resources]
        N5[Suggest a Resource]
    end
    N -.-> S6

    subgraph S7["Campus Engagement Page"]
        V1[Available Programmes]
        V2[Institutional and Student Benefits]
        V3[Previous Engagements]
        V4[Testimonials and FAQs]
        V5[Enquiry Form]
        V6[Follow-up - TBD]
        V5 --> V6
    end
    O -.-> S7

    classDef main fill:#e8efdf,stroke:#82936c,color:#222
    classDef primary fill:#d4e5ca,stroke:#52734d,stroke-width:3px,color:#222

    class LOAD,A,B,C,D,E,J,K,L,M,N,P,Q main
    class O primary
    ```