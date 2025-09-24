import type { DocumentModelState } from "document-model";

export const documentModel: DocumentModelState = {
  author: {
    name: "Powerhouse",
    website: "",
  },
  description: "A workstream document ",
  extension: ".phdm",
  id: "powerhouse/workstream",
  name: "Workstream",
  specifications: [
    {
      changeLog: [],
      modules: [
        {
          description: "",
          id: "d556aaf4-d949-4c90-844f-122c469f9b13",
          name: "workstream",
          operations: [
            {
              description: "",
              errors: [],
              examples: [],
              id: "b56e5e15-c9c9-49d9-8aaa-1805f445c838",
              name: "EDIT_WORKSTREAM",
              reducer: "",
              schema:
                "input EditWorkstreamInput {\n  code: String\n  title: String\n  status: WorkstreamStatusInput\n  sowId: PHID\n  paymentTerms: PHID\n}\n\nenum WorkstreamStatusInput {\n  RFP_DRAFT\n  PREWORK_RFC # RFP status change to RFC\n  RFP_CANCELLED\n  OPEN_FOR_PROPOSALS\n  PROPOSAL_SUBMITTED\n  NOT_AWARDED\n  AWARDED \n  IN_PROGRESS\n  FINISHED\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "05fb05cd-46a0-4737-a738-d9ccaed6a93c",
              name: "EDIT_CLIENT_INFO",
              reducer: "",
              schema:
                "input EditClientInfoInput {\n  clientId: PHID!\n  name: String\n  icon: String\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "7acc2fe7-364f-4118-859b-54fcc1747c12",
              name: "SET_REQUEST_FOR_PROPOSAL",
              reducer: "",
              schema:
                "input SetRequestForProposalInput {\n   rfpId: PHID!\n  title: String!\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "3429afbe-be49-4cd1-8973-c0d7be183835",
              name: "ADD_PAYMENT_REQUEST",
              reducer: "",
              schema: "input AddPaymentRequestInput {\n  id: PHID!\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "d18f4e95-57c0-4db4-ad36-d66874d55f81",
              name: "REMOVE_PAYMENT_REQUEST",
              reducer: "",
              schema: "input RemovePaymentRequestInput {\n  id: PHID!\n}",
              scope: "global",
              template: "",
            },
          ],
        },
        {
          description: "",
          id: "badf86a0-13d3-4c42-b22f-67e5341ff7af",
          name: "proposals",
          operations: [
            {
              description: "",
              errors: [],
              examples: [],
              id: "7db3f66a-e04f-42cf-9724-9af4f9604e43",
              name: "EDIT_INITIAL_PROPOSAL",
              reducer: "",
              schema:
                "input EditInitialProposalInput {\n  id: ID!\n  sowId: PHID\n  paymentTermsId: PHID\n  status: ProposalStatusInput\n  proposalAuthor: ProposalAuthorInput\n}\n\nenum ProposalStatusInput {\n  DRAFT\n  SUBMITTED\n  ACCEPTED\n  REJECTED\n}\n\ninput ProposalAuthorInput {\n  id: PHID!\n  name: String\n  icon: URL\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "c5e147bd-b9d9-4019-a7e3-5960612c7ae4",
              name: "ADD_ALTERNATIVE_PROPOSAL",
              reducer: "",
              schema:
                "input AddAlternativeProposalInput {\n  id: ID!\n  sowId: PHID\n  paymentTermsId: PHID\n  status: ProposalStatusInput\n  proposalAuthor: ProposalAuthorInput\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "3e970e8b-a36b-446c-8497-0dc162777b64",
              name: "EDIT_ALTERNATIVE_PROPOSAL",
              reducer: "",
              schema:
                "input EditAlternativeProposalInput {\n  id: ID!\n  sowId: PHID\n  paymentTermsId: PHID\n  status: ProposalStatusInput\n  proposalAuthor: ProposalAuthorInput\n}",
              scope: "global",
              template: "",
            },
            {
              description: "",
              errors: [],
              examples: [],
              id: "0a9f4df1-73da-4ef5-9fd7-89bf26da8eb6",
              name: "REMOVE_ALTERNATIVE_PROPOSAL",
              reducer: "",
              schema: "input RemoveAlternativeProposalInput {\n  id: ID!\n}",
              scope: "global",
              template: "",
            },
          ],
        },
      ],
      state: {
        global: {
          examples: [],
          initialValue:
            '"{\\n  \\"code\\": null,\\n  \\"title\\": null,\\n  \\"status\\": \\"RFP_DRAFT\\",\\n  \\"client\\": null,\\n  \\"rfp\\": null,\\n  \\"alternativeProposals\\": [],\\n  \\"sow\\": null,\\n  \\"paymentTerms\\": null,\\n  \\"paymentRequests\\": []\\n}"',
          schema:
            "type WorkstreamState {\n  code: String\n  title: String\n  status: WorkstreamStatus!\n  client: ClientInfo # eventually tie it to the AID?\n  rfp: RFP\n  initialProposal: Proposal\n  alternativeProposals: [Proposal!]!\n  sow: PHID\n  paymentTerms: PHID\n  paymentRequests: [PHID!]!\n}\n\nenum WorkstreamStatus {\n  RFP_DRAFT\n  PREWORK_RFC # RFP status change to RFC\n  RFP_CANCELLED\n  OPEN_FOR_PROPOSALS\n  PROPOSAL_SUBMITTED\n  NOT_AWARDED\n  AWARDED\n  IN_PROGRESS\n  FINISHED\n}\n\ntype Proposal {\n  id: ID!\n  sow: PHID! # a link with a fixed label (i.e, sow)\n  paymentTerms: PHID! # a link with a fixed label (i.e., payment terms)\n  status: ProposalStatus!\n  author: ProposalAuthor! # eventually an AID\n}\n\nenum ProposalStatus {\n  DRAFT\n  SUBMITTED\n  ACCEPTED\n  REJECTED\n}\n\ntype ClientInfo {\n  id: PHID!\n  name: String\n  icon: URL\n}\n\ntype RFP {\n  id: PHID!\n  title: String!\n}\n\ntype ProposalAuthor {\n  id: PHID!\n  name: String\n  icon: URL\n}",
        },
        local: {
          examples: [],
          initialValue: '""',
          schema: "",
        },
      },
      version: 1,
    },
  ],
};
