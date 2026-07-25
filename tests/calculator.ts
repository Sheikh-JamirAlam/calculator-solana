import * as anchor from "@anchor-lang/core";
import { Program } from "@anchor-lang/core";
import { assert } from "chai";
import { Calculator } from "../target/types/calculator";

describe("calculator", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Calculator as Program<Calculator>;
  const newAccount = anchor.web3.Keypair.generate();

  it("Initializes a new account", async () => {
    await program.methods
      .initialize()
      .accounts({
        newAccount: newAccount.publicKey,
        signer: provider.wallet.publicKey,
      })
      .signers([newAccount])
      .rpc();

    const account = await program.account.newAccount.fetch(newAccount.publicKey);

    assert.equal(account.data, 1);
  });

  it("Doubles the data", async () => {
    await program.methods
      .double()
      .accounts({
        account: newAccount.publicKey,
        signer: provider.wallet.publicKey,
      })
      .rpc();

    const account = await program.account.newAccount.fetch(newAccount.publicKey);
    assert.equal(account.data, 2);
  });
  it("Halves the data", async () => {
    await program.methods
      .halve()
      .accounts({
        account: newAccount.publicKey,
        signer: provider.wallet.publicKey,
      })
      .rpc();

    const account = await program.account.newAccount.fetch(newAccount.publicKey);
    assert.equal(account.data, 1);
  });
  it("Adds the data", async () => {
    await program.methods
      .add(5)
      .accounts({
        account: newAccount.publicKey,
        signer: provider.wallet.publicKey,
      })
      .rpc();

    const account = await program.account.newAccount.fetch(newAccount.publicKey);
    assert.equal(account.data, 6);
  });
  it("Subtracts the data", async () => {
    await program.methods
      .sub(3)
      .accounts({
        account: newAccount.publicKey,
        signer: provider.wallet.publicKey,
      })
      .rpc();

    const account = await program.account.newAccount.fetch(newAccount.publicKey);
    assert.equal(account.data, 3);
  });
});
